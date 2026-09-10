import json
from pathlib import Path


import httpx

from app.config import settings
from app.models.weather_model import weatherModel
from app.services.comfort_index_service import calculate_comfort_index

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
    "units": "metric"
    }

    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)

    response.raise_for_status()

    data = response.json()

    weather_data = {
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "wind_speed": data["wind"]["speed"],
        "visibility": data["visibility"]
    }

    weather = weatherModel(
        cityCode = city["CityCode"],
        cityName = data["name"],
        description = data["weather"][0]["description"],
        temperature = data["main"]["temp"],
        humidity = data["main"]["humidity"],
        pressure = data["main"]["pressure"],
        windSpeed = data["wind"]["speed"],
        cloudiness = data["clouds"]["all"],
        visibility = data["visibility"]
    )

    #calculate the comfort index for the weather data
    comfort_score = calculate_comfort_index(weather)

    #set the comfort score to the weather model
    weather.comfortScore = comfort_score


    return weather

    

# get the all  weather data for the all cities in the cities.json file
async def get_all_weather():
    cities = load_cities()

    weather_list = []

    for city in cities:
        weather = await get_city_weather(city)
        weather_list.append(weather)


    #sort the city list by comfort score in comfertable to uncomfortable order
    weather_list.sort(key=lambda city: city.comfortScore, 
                      reverse=True)

    #set the rank for each city based on the comfort score
    rank = 1
    for city in weather_list:
        city.rank = rank
        rank += 1

    return weather_list