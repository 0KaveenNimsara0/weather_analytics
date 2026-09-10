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

  onViewDetails: (
    cityCode: string
  ) => void;

}


function WeatherCard({
  weather,
  onViewDetails
}: WeatherCardProps) {


  // return comfort level text
  const getComfortText = (score: number) => {

    if (score >= 80) {
      return "Excellent";
    }

    if (score >= 60) {
      return "Comfortable";
    }

    if (score >= 40) {
      return "Moderate";
    }

    return "Uncomfortable";

  };


  // return comfort label style
  const getComfortStyle = (score: number) => {

    if (score >= 80) {
      return "bg-green-50 text-green-700";
    }

    if (score >= 60) {
      return "bg-blue-50 text-blue-700";
    }

    if (score >= 40) {
      return "bg-yellow-50 text-yellow-700";
    }

    return "bg-red-50 text-red-700";

  };


  // return progress bar color
  const getComfortColor = (score: number) => {

    if (score >= 80) {
      return "bg-green-500";
    }

    if (score >= 60) {
      return "bg-blue-500";
    }

    if (score >= 40) {
      return "bg-yellow-500";
    }

    return "bg-red-500";

  };


  return (

    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">


      {/* Header */}

      <div className="flex items-start justify-between gap-3">

        <div>

          <div className="mb-2 inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
            Rank #{weather.rank}
          </div>

          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            {weather.cityName}
          </h2>

          <p className="mt-1 capitalize text-sm text-gray-500">
            {weather.description}
          </p>

        </div>


        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${getComfortStyle(
            weather.comfortScore
          )}`}
        >
          {getComfortText(weather.comfortScore)}
        </span>

      </div>



      {/* Temperature */}

      <div className="mt-6">

        <p className="text-sm text-gray-400">
          Current Temperature
        </p>

        <p className="mt-1 text-3xl font-bold text-gray-900 sm:text-4xl">
          {weather.temperature}°C
        </p>

      </div>



      {/* Comfort Score */}

      <div className="mt-6 rounded-xl bg-gray-50 p-4">

        <div className="flex items-center justify-between">

          <p className="text-sm font-medium text-gray-600">
            Comfort Score
          </p>

          <p className="font-bold text-gray-900">
            {weather.comfortScore}
            <span className="text-xs font-normal text-gray-400">
              {" "} / 100
            </span>
          </p>

        </div>


        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">

          <div
            className={`h-full rounded-full ${getComfortColor(
              weather.comfortScore
            )}`}
            style={{
              width: `${weather.comfortScore}%`
            }}
          ></div>

        </div>

      </div>



      {/* Weather Information */}

      <div className="mt-5 grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-gray-50 p-3">

          <p className="text-xs text-gray-400">
            Humidity
          </p>

          <p className="mt-1 font-semibold text-gray-800">
            {weather.humidity}%
          </p>

        </div>


        <div className="rounded-xl bg-gray-50 p-3">

          <p className="text-xs text-gray-400">
            Wind
          </p>

          <p className="mt-1 font-semibold text-gray-800">
            {weather.windSpeed} m/s
          </p>

        </div>


        <div className="rounded-xl bg-gray-50 p-3">

          <p className="text-xs text-gray-400">
            Visibility
          </p>

          <p className="mt-1 font-semibold text-gray-800">
            {weather.visibility / 1000} km
          </p>

        </div>


        <div className="rounded-xl bg-gray-50 p-3">

          <p className="text-xs text-gray-400">
            Pressure
          </p>

          <p className="mt-1 font-semibold text-gray-800">
            {weather.pressure} hPa
          </p>

        </div>

      </div>



      {/* Button */}

      <button
        onClick={() =>
          onViewDetails(weather.cityCode)
        }
        className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-blue-700"
      >
        View Weather Details
      </button>


    </div>

  );

}


export default WeatherCard;