import asyncio
import json
from pathlib import Path

from fastapi import params
import httpx

from app.config import settings

#get cities json file path
CITIES_FILE = Path(__file__).resolve().parent.parent / "data" / "cities.json"


#load the cities from the cities.json file
def load_cities():
    with open(CITIES_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)
    return data.get("List", [])


#get the weather data for a specific city use OpenWeatherMap API
async def get_city_weather(city):

    url = f"{settings.OPENWEATHER_BASE_URL}/weather"

    params = {
    "id": city["CityCode"],
    "appid":settings.OPENWEATHER_API_KEY,
    "units": "metrics"
    }

    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)

    response.raise_for_status()

    data = response.json()

    return {
            "cityCode": city["CityCode"],
            "cityName": data["name"],
            "description": data["weather"][0]["description"],
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "pressure": data["main"]["pressure"],
            "windSpeed": data["wind"]["speed"],
            "cloudiness": data["clouds"]["all"],
            "visibility": data["visibility"]
        }

# get the all  weather data for the all cities in the cities.json file
async def get_all_weather():
    cities = load_cities()

    weather_list = []

    for city in cities:
        weather = await get_city_weather(city)
        weather_list.append(weather)

    return weather_list