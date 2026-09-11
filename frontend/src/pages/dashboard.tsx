import { useEffect, useState } from "react";
import WeatherCard from "../components/weatherCard";
import { useAuth0 } from "@auth0/auth0-react";




interface Weather {
  cityCode: string;
  cityName: string;
  description: string;
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  cloudiness: number;
  visibility: number;
  comfortScore: number;
  rank: number;
}

interface CacheStatus {
  status: string;
  cacheDuration: string;
}

function Dashboard() {
  const {getAccessTokenSilently} = useAuth0();
  const [weatherList, setWeatherList] = useState<Weather[]>([]);
  const [selectedCity, setSelectedCity] = useState<Weather | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cacheStatus, setCacheStatus] = useState<CacheStatus | null>(null);

  const loadCacheStatus = async () => {

  try {

    const token = await getAccessTokenSilently();

    const response = await fetch(
      "http://127.0.0.1:8000/api/cache/status",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {
      return;
    }

    const data = await response.json();

    setCacheStatus(data);

  } catch (error) {

    console.log(error);

  }

};

  // load all weather data when dashboard starts
  useEffect(() => {

  const loadWeather = async () => {

    try {

      const token = await getAccessTokenSilently();

      const response = await fetch(
        "http://127.0.0.1:8000/api/weather/all",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Failed to load weather data");
      }

      const data = await response.json();

      setWeatherList(data.cities);
      setLoading(false);

      loadCacheStatus();

    } catch (error) {

      if (error instanceof Error) {
        setError(error.message);
      }
      setLoading(false);
    }
  };

  loadWeather();
}, [getAccessTokenSilently]);

  // get selected city details
  const viewCityDetails = async (cityCode: string) => {

    try {

      const token = await getAccessTokenSilently();

      const response = await fetch(
        `http://127.0.0.1:8000/api/weather/${cityCode}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );


      if (!response.ok) {

        throw new Error(
          "Failed to load city details"
        );

      }


      const data = await response.json();


      setSelectedCity(data);


      // scroll to details section
      setTimeout(() => {

        document
          .getElementById("city-details")
          ?.scrollIntoView({
            behavior: "smooth"
          });

      }, 100);


    } catch (error) {

      console.log(error);

    }

  };


  // filter weather list using city name
  const filteredWeather = weatherList.filter((weather) =>

    weather.cityName
      .toLowerCase()
      .includes(search.toLowerCase())

  );


  // backend already sorts highest score first
  const topCity = weatherList[0];


  if (loading) {
    return (

      <div className="flex min-h-screen items-center justify-center bg-white">

        <div className="text-center">

          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>

          <p className="mt-4 text-gray-500">
            Loading weather data...
          </p>

        </div>

      </div>

    );
  }

  if (error) {
    return (

      <div className="flex min-h-screen items-center justify-center bg-white p-4">

        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-red-50 p-8 text-center">

          <h2 className="text-xl font-bold text-red-600">
            Unable to load weather data
          </h2>

          <p className="mt-2 text-sm text-red-500">
            {error}
          </p>

        </div>

      </div>

    );
  }

  return (

    <main className="min-h-screen bg-white">


      {/* Header */}

      <header className="border-b border-gray-100 bg-white">

        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Weather Analytics
              </p>

              <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                Weather Comfort Dashboard
              </h1>

            </div>


            <div className="flex flex-wrap gap-2">

              <div className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                Live Weather Data
              </div>

              {cacheStatus && (

                <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

                  Cache: {cacheStatus.status}

                </div>

              )}

            </div>

          </div>

        </div>

      </header>



      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">


        {/* Intro */}

        <div className="mb-8">

          <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
            Find the most comfortable city
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Compare current weather conditions and Comfort Index scores
            across all available cities.
          </p>

        </div>



        {/* Summary Cards */}

        <div className="mb-10 grid gap-5 md:grid-cols-2">


          {/* Total Cities */}

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">

            <p className="text-sm font-medium text-gray-500">
              Cities Analysed
            </p>

            <div className="mt-3 flex items-end justify-between">

              <p className="text-4xl font-bold text-gray-900">
                {weatherList.length}
              </p>

              <p className="text-sm text-gray-400">
                Locations
              </p>

            </div>

          </div>



          {/* Most Comfortable */}

          {topCity && (

            <div className="rounded-2xl bg-blue-600 p-6 text-white">

              <p className="text-sm text-blue-100">
                Most Comfortable City
              </p>

              <div className="mt-4 flex items-end justify-between gap-4">

                <div>

                  <p className="text-2xl font-bold sm:text-3xl">
                    {topCity.cityName}
                  </p>

                  <p className="mt-1 capitalize text-sm text-blue-100">
                    {topCity.description}
                  </p>

                </div>


                <div className="text-right">

                  <p className="text-3xl font-bold">
                    {topCity.comfortScore}
                  </p>

                  <p className="text-xs text-blue-100">
                    Comfort Score
                  </p>

                </div>

              </div>

            </div>

          )}

        </div>



        {/* Ranking Header and Search */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>

            <p className="text-sm font-medium text-blue-600">
              City Rankings
            </p>

            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              Weather Comfort Ranking
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Most comfortable to least comfortable
            </p>

          </div>


          <div className="w-full sm:w-80">

            <label className="mb-2 block text-sm font-medium text-gray-700">
              Search City
            </label>

            <input
              type="text"
              placeholder="Enter city name..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>

        </div>



        {/* Weather Cards */}

        {filteredWeather.length > 0 ? (

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredWeather.map((weather) => (

              <WeatherCard
                key={weather.cityCode}
                weather={weather}
                onViewDetails={viewCityDetails}
              />

            ))}

          </div>

        ) : (

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-10 text-center">

            <p className="text-lg font-semibold text-gray-800">
              No city found
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Try searching using another city name.
            </p>

          </div>

        )}



        {/* Selected City Details */}

        {selectedCity && (

          <section
            id="city-details"
            className="mt-12 rounded-3xl border border-gray-100 bg-gray-50 p-5 sm:p-8"
          >

            <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-start sm:justify-between">

              <div>

                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Detailed Weather
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                  {selectedCity.cityName}
                </h2>

                <p className="mt-1 capitalize text-gray-500">
                  {selectedCity.description}
                </p>

              </div>


              <button
                onClick={() => setSelectedCity(null)}
                className="w-full rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 sm:w-auto"
              >
                Close Details
              </button>

            </div>



            {/* Main Detail Cards */}

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Temperature
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {selectedCity.temperature}°C
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Comfort Score
                </p>

                <p className="mt-2 text-2xl font-bold text-blue-600">
                  {selectedCity.comfortScore}
                  <span className="text-sm font-normal text-gray-400">
                    {" "} / 100
                  </span>
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Humidity
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {selectedCity.humidity}%
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Wind Speed
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {selectedCity.windSpeed}
                  <span className="text-sm font-normal text-gray-400">
                    {" "}m/s
                  </span>
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Visibility
                </p>

                <p className="mt-2 text-xl font-semibold text-gray-900">
                  {selectedCity.visibility / 1000} km
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Pressure
                </p>

                <p className="mt-2 text-xl font-semibold text-gray-900">
                  {selectedCity.pressure} hPa
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Cloudiness
                </p>

                <p className="mt-2 text-xl font-semibold text-gray-900">
                  {selectedCity.cloudiness}%
                </p>

              </div>


              <div className="rounded-2xl bg-white p-5">

                <p className="text-sm text-gray-500">
                  Weather
                </p>

                <p className="mt-2 capitalize font-semibold text-gray-900">
                  {selectedCity.description}
                </p>

              </div>

            </div>



            {/* Comfort Progress */}

            <div className="mt-6 rounded-2xl bg-white p-5">

              <div className="flex items-center justify-between">

                <p className="text-sm font-medium text-gray-700">
                  Comfort Level
                </p>

                <p className="font-semibold text-blue-600">
                  {selectedCity.comfortScore}%
                </p>

              </div>


              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">

                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{
                    width: `${selectedCity.comfortScore}%`
                  }}
                ></div>

              </div>

            </div>

          </section>

        )}


      </div>
    </main>
  );
}

export default Dashboard;