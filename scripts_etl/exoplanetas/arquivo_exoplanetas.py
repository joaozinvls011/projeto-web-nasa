import requests
import sys
from pathlib import Path
from sqlalchemy.exc import IntegrityError 

pasta_path = Path(__file__).resolve().parents[2]
pasta_backend = pasta_path / "backend-projetoWebNasa"   
sys.path.append(str(pasta_backend))

from banco_de_dados import SessionLocal
from models import Exoplaneta

url_exoplanetas = "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+pl_name,hostname,disc_year,pl_rade+from+ps+where+pl_rade<2&format=json"

db = SessionLocal()
cache_existente = db.query(Exoplaneta).first()

if cache_existente:
    print("Cache existente encontrado. Nenhuma atualização necessária.")
    db.close()
    sys.exit()

resposta = requests.get(url_exoplanetas)
dados_exoplanetas = resposta.json()

planetas_vistos = []
nome_vistos = []

for planetas in dados_exoplanetas:
    if planetas['disc_year'] >= 2023 and planetas['pl_rade'] >= 0.9 and planetas['pl_rade'] <= 1.2:
        if planetas['pl_name'] not in nome_vistos:
            nome_vistos.append(planetas['pl_name'])
            planetas_vistos.append(planetas)

for planetas in planetas_vistos:
    try:    
        exoplaneta = Exoplaneta(
            nome=planetas['pl_name'],
            estrela_mae=planetas['hostname'],
            ano_descoberta=planetas['disc_year'],
            raio_planeta=planetas['pl_rade']
        )
        db.add(exoplaneta)
        db.commit()
    except IntegrityError:
        db.rollback()
        print(f"Erro ao adicionar o exoplaneta {planetas['pl_name']}. Registro duplicado ou inválido.")

db.close()