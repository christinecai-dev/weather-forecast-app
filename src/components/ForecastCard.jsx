import {formatDay, getWeatherIconUrl} from '../utils/formatters';

function ForecastCard ({item, unit}){
    return(
        <div className = "forecast-card">
            <p>{formatDay(item.dt_txt)}</p>
            <img
                src={getWeatherIconUrl(item.weather[0].icon)}
                alt={item.weather[0].description}
            />
            <p>{Math.round(item.main.temp)}° {unit === 'metric' ? 'C' : 'F'}</p>
            <p>{item.weather[0].main}</p>
        </div>
    );
}

export default ForecastCard;