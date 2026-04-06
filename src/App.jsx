import { useState } from 'react'
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import UnitToggle from './components/UnitToggle';
import './App.css'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastCity, setLastCity] = useState('Vancouver')

  const fetchWeatherByCity = async(city, selectedUnit=unit) => {
    try{
      setLoading(true);
      setError('');
      setLastCity(city);

      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${selectedUnit}`
      );

      if (!weatherResponse.ok){
        throw new Error('City not found. Please enter a valid city name.');
      }

      const weatherData = await weatherResponse.json();
      setWeather(weatherData);

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${selectedUnit}`
      );

      if (!forecastResponse.ok){
        throw new Error ('Forecast data could not be loaded.')
      }

      const forecastData = await forecastResponse.json();

      const dailyForecast = forecastData.list.filter((item)=>
        item.dt_txt.includes('12:00:00')
      );

      setForecast(dailyForecast);
    }catch(err){
      setWeather(null);
      setForecast([]);
      setError(err.message || 'Something went wrong. Please try again')
    }finally{
      setLoading(false);
    }
  };

  const handleUnitToggle = (selectedUnit) => {
    if (selectedUnit === unit) return;
    setUnit(selectedUnit);
    fetchWeatherByCity(lastCity, selectedUnit);
  };


  return (
    <div className="app">
      <div className="overlay">
        <div className="container">
          <h1>Weather Forecast App</h1>
          <p className="subtitle">Search any city to view current weather and forecast</p>

          <SearchBar onSearch={fetchWeatherByCity}/>
          <UnitToggle unit={unit} onToggle={handleUnitToggle}/>

          {loading && <p className="message">Loading weather data...</p>}
          {error && <p className="error-message">{error}</p>}

          {!loading && !error && (
            <>
              <WeatherCard weather={weather} unit={unit}/>
              <ForecastList forecast={forecast} unit={unit}/>
            </>
          )}

        </div>

      </div>

    </div>
  )
}

export default App;
