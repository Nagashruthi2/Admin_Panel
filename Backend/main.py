from fastapi import FastAPI,Depends,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from db_model import SessionLocal,engine,base,Products
from pydantic import BaseModel,Field
from sqlalchemy.orm import Session
from typing import Annotated

app=FastAPI()

origins=["http://127.0.0.1:5500"]

app.add_middleware(
    CORSMiddleware,
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
    allow_origins=origins
)

class ProductData(BaseModel):
    name:Annotated[str,Field(min_length=5)]
    price:Annotated[int,Field(le=2000000)]
    ratings:Annotated[float,Field(le=5)]
    quantity:int



def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/products")
def productDetails(data:ProductData,db:Session=Depends(get_db)):
    oldProduct=db.query(Products).filter(Products.name==data.name).first()
    if oldProduct:
        raise HTTPException(status_code=409,detail="Failed to add Product already exist")
    model=Products(
        name=data.name,
        price=data.price,
        ratings=data.ratings,
        quantity=data.quantity
    )
    db.add(model)
    db.commit()
    db.refresh(model)
    return {
        "message": "Product added successfully",
        "data": model
    }

@app.get("/")
def get_all_product(db:Session=Depends(get_db)):
    products=db.query(Products).all()
    if not products:
        raise HTTPException(status_code=404,detail="Store is empty")
    return products


@app.put("/update_product/{_id}")
def update_product(data:ProductData,_id:int,db:Session=Depends(get_db)):
    result=db.query(Products).filter(Products.id==_id).first()
    if not result:
        raise HTTPException(status_code=404,detail="Product not found")
    result.name=data.name
    result.price=data.price
    result.ratings=data.ratings
    result.quantity=data.quantity
    db.commit()
    return {
        "message":"Product updated successfully"
    }

@app.put("/quantity_incre/{_id}")
def incre_decre(_id:int,db:Session=Depends(get_db)):
    result=db.query(Products).filter(Products.id==_id).first()
    result.quantity+=1
    db.commit()
    db.refresh(result)

@app.put("/quantity_decre/{_id}")
def incre_decre(_id:int,db:Session=Depends(get_db)):
    result=db.query(Products).filter(Products.id==_id).first()
    result.quantity-=1
    db.commit()
    db.refresh(result)


@app.delete("/delete/{_id}")
def delete_product(_id:int,db:Session=Depends(get_db)):
    product=db.query(Products).filter(Products.id==_id).first()
    if not product:
        raise HTTPException(status_code=404,detail="Product is not found")
    db.delete(product)
    db.commit()
    
    return {"message":"Product deleted successfully"}

    

base.metadata.create_all(bind=engine)