import { getWeatherIconUrl } from "../utils/formatters";

function WeatherCard({weather, unit}){
    if (!weather) return null;

    return(
        <div className = "weather-card fade-in">
            <h2>
                {weather.name}, {weather.sys.country}
            </h2>
            <img
                src={getWeatherIconUrl (weather.weather[0].icon)}
                alt={weather.weather[0].description}
            />
            <p className = "temperature">
                {Math.round(weather.main.temp)}° {unit === 'metric' ? 'C' : 'F'}
            </p>
            <p className="description">{weather.weather[0].description}</p>
            <div className="weather-details">
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Wind: {weather.wind.speed} {unit === 'metric' ? 'm/s' : 'mph' }</p>
                <p>Feels like: {Math.round(weather.main.feels_like)}°</p>
            </div>       
        </div>
    );
}

export default WeatherCard;