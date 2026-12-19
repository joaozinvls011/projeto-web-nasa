import requests
import sys
from pathlib import Path
from sqlalchemy.exc import IntegrityError
from datetime import datetime

pasta_path = Path(__file__).resolve().parents[2]
pasta_backend = pasta_path / "backend-projetoWebNasa"   
sys.path.append(str(pasta_backend))

from banco_de_dados import SessionLocal
from models import TempestadeSolar

url_donki = "https://ccmc.gsfc.nasa.gov/DONKI-API/get/FLR?startDate=2024-05-01&endDate=2024-05-15"

db = SessionLocal()
cache_existente = db.query(TempestadeSolar).first()

if cache_existente:
    print("Cache existente encontrado. Nenhuma atualização necessária.")
    db.close()
    sys.exit()

resposta = requests.get(url_donki)

dados_clima = resposta.json()
for explosoes in dados_clima:
    if 'M' in explosoes['classType'] or 'X' in explosoes['classType']:
        try:
            nova_tempestade = TempestadeSolar(
                classe_completa=explosoes['classType'],
                classe_principal=explosoes['classType'][0],
                data_inicio=datetime.fromisoformat(explosoes['beginTime']),
                data_pico=datetime.fromisoformat(explosoes['peakTime']),
                data_fim=datetime.fromisoformat(explosoes['endTime'])
                
            )
            db.add(nova_tempestade)
            db.commit()
        except IntegrityError:
            db.rollback()
            print(f"Erro ao adicionar a tempestade solar {explosoes['flrID']}. Registro duplicado ou inválido.")

db.close()