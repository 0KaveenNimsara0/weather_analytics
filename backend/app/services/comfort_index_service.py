

# calculate the comfort index in temperature
# set the temperature comfort range in 21 to 27  celsius
# set the panelty point number 7 (every 1 celsius below 21 or above 27 will reduce the score by 7 points)
def calculate_temperature_score(temperature):
    if temperature < 21:
        temp_score = 100 -((21 - temperature) * 7)

    elif temperature <=27:
        temp_score = 100

    else:

        temp_score = 100 -((temperature - 27) * 7)
    return max(0,temp_score)



# calculate the comfort index in humidity
# set the humidity comfort range in 40% to 60%
# set the penalty point number 2 (every 1% below 40 or above 60 will reduce the score by 2 points)
def calculate_humidity_score(humidity):

    if humidity < 40:
        hum_score = 100 - ((40 - humidity )*2)

    elif humidity <= 60:
        hum_score = 100

    else:
        hum_score = 100 - ((humidity - 60) * 2)

    return max(0, hum_score)


# calculate the comfort index in wind speed
# set the wind speed comfort range in 0 to 5 m/s
# set the penalty point number 10(every 1 m/s above 5 will reduce the score by 10 points)
def calculate_wind_speed_score(wind_speed):
    
    if wind_speed <= 5:
        wind_score = 100

    else:
        wind_score = 100 - ((wind_speed - 5) * 10)

    return max(0, wind_score)



#calculate the comfort index in visibility
# set the visibility comfort range in 10 km and above
# scale the visibility score to 100 for 10 km and above, and scale it down linearly for lower visibility values
def calculate_visibility_score(visibility):

    #convert the openwether true came visibility data meter to km
    visibility_km =visibility/1000

    if visibility_km >= 10:
        visibility_score = 100
    else:
        visibility_score = ( visibility_km * 10)
    return max(0, visibility_score)

#calculate the comfort index in cloudiness
# set the cloudiness comfort range in 0% to 100%
# set the penalty point number 1 (every 1% of cloudiness will reduce the score by 1 point)
def calculate_cloudiness_score(cloudiness):

    #100 -18 = 82
    cloudiness_score = 100 - cloudiness

    return cloudiness_score


#calculate the overall comfort index use the temperature, humidity, wind speed, and visibility scores 
# deviding by 4 to get the average score
def calculate_comfort_index(weather):

    temperature_score = calculate_temperature_score(weather.temperature)
    humidity_score = calculate_humidity_score(weather.humidity)
    wind_speed_score = calculate_wind_speed_score(weather.windSpeed)
    visibility_score = calculate_visibility_score(weather.visibility)
    cloudiness_score = calculate_cloudiness_score(weather.cloudiness)

    # Calculate the overall comfort index as the average of the individual scores
    comfort_index = (temperature_score + humidity_score + wind_speed_score + visibility_score + cloudiness_score) / 5


    #
    if weather.windSpeed >= 20:
        comfort_index =min(comfort_index, 20)

    if visibility_score <= 10:
        comfort_index = min(comfort_index, 30)

    return round(comfort_index, 1)