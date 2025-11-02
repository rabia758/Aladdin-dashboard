from fastapi import APIRouter, Query

router = APIRouter()

@router.get("/")
async def get_indicators(country: str = Query(...), indicator: str = Query(...)):
    return {"country": country, "indicator": indicator, "value": "sample data"}
