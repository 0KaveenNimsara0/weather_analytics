from fastapi import APIRouter, HTTPException

from app.services.weather_service import get_all_weather

# weather router
router = APIRouter(
    prefix="/api/weather",
    tags=["Weather"]
)


# get weather data for all cities in the cities.json file
@router.get("")
async def get_weather():
    try:
        weather_data = await get_all_weather()

        return {
            "count": len(weather_data),
            "cities": weather_data
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve weather data"
        )