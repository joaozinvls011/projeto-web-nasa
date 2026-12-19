from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from banco_de_dados import engine, SessionLocal
import models
from sqlalchemy.orm import Session

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def pagPrincipal():
    return {'mensagem' : 'Servidor Web no ar!'}

# Lista de asteroides
@app.get("/asteroides")
def listar_asteroides(db: Session = Depends(get_db)):

    asteroide = db.query(models.Asteroide).order_by(models.Asteroide.data_aproximacao.desc()).all()
    return asteroide

# Lista de exoplanetas
@app.get("/planetas")
def listar_planetas(db: Session = Depends(get_db)):

    exoplaneta = db.query(models.Exoplaneta).order_by(models.Exoplaneta.ano_descoberta.desc(), models.Exoplaneta.nome.desc()).all()
    return exoplaneta

# Busca de exoplanetas por nome
@app.get("/planetas/{nome_planeta}")
def buscar_planeta(nome_planeta: str, db: Session = Depends(get_db)):
    exoplaneta = db.query(models.Exoplaneta).filter(models.Exoplaneta.nome == nome_planeta).first()
    if exoplaneta:
        return exoplaneta
    else:
        return {"mensagem": "Exoplaneta não encontrado."}

# Lista de tempestades solares
@app.get("/tempestades_solares")
def listar_tempestades_solares(db: Session = Depends(get_db)):

    tempestade_solar = db.query(models.TempestadeSolar).order_by(models.TempestadeSolar.data_inicio.desc()).all()
    return tempestade_solar 



