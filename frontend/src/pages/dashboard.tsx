import { useEffect, useState } from "react";
import WeatherCard from "../components/weatherCard";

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

function Dashboard() {
  const [weatherList, setWeatherList] = useState<Weather[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/weather/all")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load weather data");
        }

        return response.json();
      })
      .then((data) => {
        setWeatherList(data.cities);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <p className="p-10 text-center">
        Loading weather data...
      </p>
    );
  }

  if (error) {
    return (
      <p className="p-10 text-center text-red-500">
        {error}
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Weather Comfort Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            Cities ranked from most comfortable to least comfortable.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {weatherList.map((weather) => (
            <WeatherCard
              key={weather.cityCode}
              weather={weather}
            />
          ))}
        </div>

      </div>
    </main>
  );
}

export default Dashboard;