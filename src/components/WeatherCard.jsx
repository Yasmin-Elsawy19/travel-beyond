import { useEffect, useState } from "react";

const WeatherCard = ({ city }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWeather = async () => {
      try {
        const response = await fetch(
          `https://wttr.in/${city}?format=j1`
        );

        const data = await response.json();

        setWeather({
          temp: data.current_condition[0].temp_C,
          condition:
            data.current_condition[0].weatherDesc[0].value,
          humidity:
            data.current_condition[0].humidity,
        });
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getWeather();
  }, [city]);

  if (loading) {
    return (
      <div className="bg-slate-800 p-5 rounded-2xl mt-8">
        Loading weather...
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-6 rounded-2xl mt-8">
      <h3 className="text-2xl font-semibold mb-4">
        Current Weather 🌤️
      </h3>

      <div className="space-y-2">
        <p>🌡 Temperature: {weather.temp}°C</p>
        <p>☁️ Condition: {weather.condition}</p>
        <p>💧 Humidity: {weather.humidity}%</p>
      </div>
    </div>
  );
};

export default WeatherCard;