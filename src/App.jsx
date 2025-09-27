
import React, { useEffect, useState } from 'react';
import WeatherBackground from './components/weatherBackground';
import {
  convertTemperature,
  getHumidityDescription as getHumidityValue,
  getVisibilityDescription as getVisibilityValue,
  getWindDirection
} from './components/Helper';
import {
  HumidityIcon,
  WindIcon,
  VisibilityIcon,
  SunriseIcon,
  SunsetIcon
} from './components/icons';

const App = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [unit, setUnit] = useState('C');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_KEY = '2c1de8af90a8443670cf822444786931';

  useEffect(() => {
    if (city.trim().length >= 3 && !weather) {
      const timer = setTimeout(() => fetchSuggestions(city), 500);
      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
    }
  }, [city, weather]);

  const fetchSuggestions = async (query) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
      );
      res.ok ? setSuggestions(await res.json()) : setSuggestions([]);
    } catch {
      setSuggestions([]);
    }
  };

  const fetchWeatherData = async (url, name = '') => {
    setError('');
    setWeather(null);
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'City not found');
      setWeather(data);
      setCity(name || data.name);
      setSuggestions([]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return setError('Please enter a valid city name');
    await fetchWeatherData(
      `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
    );
  };

  const getWeatherCondition = () =>
    weather && {
      main: weather.weather[0].main,
      isDay: Date.now() / 1000 > weather.sys.sunrise && Date.now() / 1000 < weather.sys.sunset,
    };

  return (
  <div className="relative min-h-screen h-screen w-screen flex items-center justify-center overflow-hidden">
    <WeatherBackground condition={getWeatherCondition()} />

    <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-2xl p-6 sm:p-8 max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl w-full border border-white/30 z-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-center mb-6 text-white">Weather App</h1>

      {weather ? (
        <div className="mt-6 text-center transition-opacity duration-500">
          <button
            onClick={() => {
              setWeather(null);
              setCity('');
            }}
            className="mb-4 bg-purple-900 hover:bg-purple-700 text-white font-semibold py-1 px-3 rounded transition-colors"
          >
            New Search
          </button>

          <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-2">
            <h2 className="text-3xl font-bold text-white">{weather.name}</h2>
            <button
              onClick={() => setUnit((u) => (u === 'C' ? 'F' : 'C'))}
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-1 px-3 rounded transition-colors"
            >
              &deg;{unit}
            </button>
          </div>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
            className="mx-auto my-4 animate-bounce"
          />
          <p className="text-4xl text-white">
            {convertTemperature(weather.main.temp, unit)}&deg;{unit}
          </p>
          <p className="capitalize text-white">{weather.weather[0].description}</p>

          <div className="flex flex-wrap justify-around mt-6">
            {[
              [HumidityIcon, 'Humidity', `${weather.main.humidity}% (${getHumidityValue(weather.main.humidity)})`],
              [
                WindIcon,
                'Wind',
                `${weather.wind.speed} m/s ${
                  weather.wind.deg ? `(${getWindDirection(weather.wind.deg)})` : ''
                }`,
              ],
              [VisibilityIcon, 'Visibility', getVisibilityValue(weather.visibility)],
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex flex-col items-center m-2 text-white">
                <Icon />
                <p className="mt-1 font-semibold">{label}</p>
                <p className="text-sm">{value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-around mt-6">
            {[
              [SunriseIcon, 'Sunrise', weather.sys.sunrise],
              [SunsetIcon, 'Sunset', weather.sys.sunset],
            ].map(([Icon, label, time]) => (
              <div key={label} className="flex flex-col items-center m-2 text-white">
                <Icon />
                <p className="mt-1 font-semibold">{label}</p>
                <p className="text-sm">
                  {new Date(time * 1000).toLocaleTimeString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-white">
            <p>
              <strong>Feels Like:</strong> {convertTemperature(weather.main.feels_like, unit)}&deg;{unit}
            </p>
            <p>
              <strong>Pressure:</strong> {weather.main.pressure} hPa
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSearch} className="flex flex-col relative">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city or country (min 3 letters)"
            className="mb-4 p-3 rounded border border-white bg-transparent text-white placeholder-white focus:outline-none focus:border-blue-300 transition duration-300"
          />
          {suggestions.length > 0 && (
            <div className="absolute top-12 left-0 right-0 bg-white/10 shadow-md rounded z-20">
              {suggestions.map((s) => (
                <button
                  type="button"
                  key={`${s.lat}-${s.lon}`}
                  onClick={() =>
                    fetchWeatherData(
                      `https://api.openweathermap.org/data/2.5/weather?lat=${s.lat}&lon=${s.lon}&appid=${API_KEY}&units=metric`,
                      `${s.name}, ${s.country}${s.state ? `, ${s.state}` : ''}`
                    )
                  }
                  className="block hover:bg-blue-700 bg-transparent px-4 py-2 text-sm text-left w-full transition-colors text-white"
                >
                  {s.name}, {s.country} {s.state && `, ${s.state}`}
                </button>
              ))}
            </div>
          )}
          <button
            type="submit"
            className="bg-purple-700 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors"
          >
            Get Weather
          </button>
        </form>
      )}
      {loading && <p className="mt-4 text-white text-center">Loading...</p>}
      {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
    </div>
  </div>
);
};

export default App;