from pydantic import BaseModel

class weatherModel (BaseModel):
    cityCode:str
    cityName:str
    description:str
    temperature:float
    humidity:int
    pressure:int
    windSpeed:float
    cloudiness:int
    visibility:int
    comfortScore:float | None = None
    rank:int | None = None