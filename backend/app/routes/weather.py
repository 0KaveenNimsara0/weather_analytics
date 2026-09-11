from fastapi import APIRouter, Depends, HTTPException

from app.services.weather_service import get_all_weather, get_city_weather, load_cities

from app.auth import auth0

# weather router
router = APIRouter(
    prefix="/api/weather",
    tags=["Weather"]
)


# get weather data for all cities in the cities.json file
@router.get("/all", dependencies=[Depends(auth0.require_auth())])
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

# get weather data from use specific city code
@router.get("/{city_code}", dependencies=[Depends(auth0.require_auth())])
async def get_each_city_weather(city_code: str):

    cities = load_cities()

    selected_city = None

    for city in cities:
        if city["CityCode"] == city_code:
            selected_city = city
            break

    if selected_city is None:
        raise HTTPException(
            status_code=404,
            detail="City not found"
        )

    try:
        weather = await get_city_weather(selected_city)

        return weather

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve weather data"
        )