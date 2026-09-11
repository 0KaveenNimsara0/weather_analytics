from types import SimpleNamespace

from app.services.comfort_index_service import (
    calculate_temperature_score,
    calculate_humidity_score,
    calculate_wind_speed_score,
    calculate_visibility_score,
    calculate_cloudiness_score,
    calculate_comfort_index
)


# test temperature inside comfortable range
def test_temperature_comfortable():

    score = calculate_temperature_score(24)

    assert score == 100


# test temperature above comfortable range
def test_temperature_high():

    score = calculate_temperature_score(30)

    assert score == 79


# test very low temperature does not go below zero
def test_temperature_minimum_score():

    score = calculate_temperature_score(0)

    assert score == 0


# test humidity inside comfortable range
def test_humidity_comfortable():

    score = calculate_humidity_score(50)

    assert score == 100


# test high humidity
def test_humidity_high():

    score = calculate_humidity_score(70)

    assert score == 80


# test comfortable wind speed
def test_wind_speed_comfortable():

    score = calculate_wind_speed_score(3)

    assert score == 100


# test higher wind speed
def test_wind_speed_high():

    score = calculate_wind_speed_score(8)

    assert score == 70


# test visibility at 10 km
def test_visibility_good():

    score = calculate_visibility_score(10000)

    assert score == 100


# test visibility at 5 km
def test_visibility_medium():

    score = calculate_visibility_score(5000)

    assert score == 50


# test clear skies
def test_cloudiness_clear():

    score = calculate_cloudiness_score(0)

    assert score == 100


# test partially cloudy skies
def test_cloudiness_partial():

    score = calculate_cloudiness_score(18)

    assert score == 82


# test final comfort index
def test_final_comfort_index():

    weather = SimpleNamespace(
        temperature=24,
        humidity=50,
        windSpeed=3,
        visibility=10000,
        cloudiness=0
    )

    score = calculate_comfort_index(weather)

    assert score == 100.0