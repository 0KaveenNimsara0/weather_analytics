import time


# Cache valid time
# 300 seconds = 5 minutes
CACHE_TIME = 300


# Store all weather data
cached_weather = None

# Store the time when weather data was saved
cached_time = 0

# Store the latest cache status
cache_status = "MISS"


def get_cached_weather():

    # Use the global variables defined above
    global cached_weather
    global cached_time
    global cache_status


    # If there is no data in the cache
    if cached_weather is None:

        cache_status = "MISS"

        return None


    # Calculate how old the cached data is
    cache_age = time.time() - cached_time


    # If cache is less than 5 minutes old
    if cache_age < CACHE_TIME:

        cache_status = "HIT"

        # Return cached weather data
        return cached_weather


    # If cache is older than 5 minutes,
    # clear the old cached data
    cached_weather = None
    cached_time = 0
    cache_status = "MISS"

    return None


def save_weather_to_cache(data):

    # Use the global cache variables
    global cached_weather
    global cached_time


    # Save the weather data in memory
    cached_weather = data

    # Save the current time
    cached_time = time.time()


def get_cache_status():

    # Check whether the current cache is still valid
    get_cached_weather()


    # Return the current cache status
    return {
        "status": cache_status,
        "cacheDuration": "5 minutes"
    }