from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def get_countries():
    return [
        {"code": "US", "name": "United States"},
        {"code": "CN", "name": "China"},
        {"code": "PK", "name": "Pakistan"},
    ]
