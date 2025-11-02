from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class Asset(BaseModel):
    symbol: str
    weight: float

class Portfolio(BaseModel):
    name: str
    assets: List[Asset]

@router.post("/create")
async def create_portfolio(data: Portfolio):
    return {"message": "Portfolio created successfully", "portfolio": data}
