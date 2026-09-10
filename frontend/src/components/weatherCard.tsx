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

interface WeatherCardProps {
  weather: Weather;
}

function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {weather.cityName}
        </h2>

        <span className="text-lg font-semibold">
          #{weather.rank}
        </span>
      </div>

      <p className="mt-2 capitalize text-gray-500">
        {weather.description}
      </p>

      <p className="mt-4 text-4xl font-bold">
        {weather.temperature}°C
      </p>

      <div className="mt-5">
        <p className="text-sm text-gray-500">
          Comfort Score
        </p>

        <p className="text-2xl font-bold">
          {weather.comfortScore} / 100
        </p>
      </div>

      <div className="mt-5 space-y-2 text-sm">
        <p>Humidity: {weather.humidity}%</p>

        <p>
          Wind Speed: {weather.windSpeed} m/s
        </p>

        <p>
          Visibility: {weather.visibility / 1000} km
        </p>

        <p>
          Pressure: {weather.pressure} hPa
        </p>

        <p>
          Cloudiness: {weather.cloudiness}%
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;