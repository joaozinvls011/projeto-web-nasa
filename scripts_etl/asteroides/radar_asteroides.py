import requests
import sys
import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy.exc import IntegrityError
from datetime import date

load_dotenv()  
chave_api = os.getenv("NASA_API_KEY")

nasa_url = f"https://api.nasa.gov/neo/rest/v1/feed?api_key={chave_api}"

pasta_path = Path(__file__).resolve().parents[2]
pasta_backend = pasta_path / "backend-projetoWebNasa"   
sys.path.append(str(pasta_backend))

from banco_de_dados import SessionLocal
from models import Asteroide


db = SessionLocal()
cache_existente = db.query(Asteroide).filter(Asteroide.data_aproximacao == date.today()).first()

if cache_existente:
    print("Cache existente encontrado. Nenhuma atualização necessária.")
    db.close()
    sys.exit()

resposta = requests.get(nasa_url)

nasa_dados = resposta.json()

for datas in nasa_dados['near_earth_objects']:
    for asteroide in nasa_dados['near_earth_objects'][datas]:
        if asteroide['is_potentially_hazardous_asteroid']:
            try:
                novo_asteroide = Asteroide(
                    nome=asteroide['name'],
                    diametro_maximo_m=asteroide['estimated_diameter']['meters']['estimated_diameter_max'],
                    data_aproximacao=date.fromisoformat(asteroide['close_approach_data'][0]['close_approach_date'])
                )
                db.add(novo_asteroide)
                db.commit()
            except IntegrityError:
                db.rollback()
                print(f"Erro ao adicionar o asteroide {asteroide['name']}. Registro duplicado ou inválido.")

db.close()