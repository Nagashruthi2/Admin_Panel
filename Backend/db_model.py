from sqlalchemy.orm import declarative_base,sessionmaker
from sqlalchemy import create_engine,Integer,String,Column,Float
from dotenv import load_dotenv
import os

load_dotenv()

URL=os.getenv("URL")


engine=create_engine(URL)

SessionLocal=sessionmaker(bind=engine)

base=declarative_base()

class Products(base):
    __tablename__="products"
    id=Column(Integer,primary_key=True)
    name=Column(String)
    price=Column(Integer)
    ratings=Column(Float)
    quantity=Column(Integer)

