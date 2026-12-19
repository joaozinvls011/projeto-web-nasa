from sqlalchemy import Column, Integer, String, Float, Date, DateTime, UniqueConstraint 
from banco_de_dados import Base

class Exoplaneta(Base):
    __tablename__ = "exoplanetas"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, unique=True, nullable=False)
    estrela_mae = Column(String, nullable=False)
    ano_descoberta = Column(Integer, nullable=False)
    raio_planeta = Column(Float, nullable=False)

class Asteroide(Base):
    __tablename__ = "asteroides"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, nullable=False)
    data_aproximacao = Column(Date, nullable=False)
    diametro_maximo_m = Column(Float, nullable=False)
    __table_args__ = (UniqueConstraint("nome", "data_aproximacao", name="antiDupAst"),
)

class TempestadeSolar(Base):
    __tablename__ = "tempestades_solares"
    id = Column(Integer, primary_key=True, index=True)
    classe_completa = Column(String, nullable=False)
    classe_principal = Column(String, nullable=False)
    data_inicio = Column(DateTime, nullable=False)
    data_pico = Column(DateTime, nullable=False)
    data_fim = Column(DateTime, nullable=False)
    __table_args__ = (UniqueConstraint("data_inicio", "classe_completa", name="antiDupTemp"),
)