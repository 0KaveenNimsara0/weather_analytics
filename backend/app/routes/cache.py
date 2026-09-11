from fastapi import APIRouter, Depends

from app.services.cache_service import get_cache_status
from app.auth import auth0

router = APIRouter(
    prefix="/api/cache",
    tags=["Cache"]
)

@router.get("/status",dependencies=[Depends(auth0.require_auth())])
def cache_status():
    return get_cache_status()