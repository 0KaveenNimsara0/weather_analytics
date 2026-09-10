from fastapi import APIRouter

from app.services.cache_service import get_cache_status

router = APIRouter(
    prefix="/api/cache",
    tags=["Cache"]
)

@router.get("/status")
def cache_status():
    return get_cache_status()