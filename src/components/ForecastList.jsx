import ForecastCard from './ForecastCard'

function ForecastList({forecast, unit}){
    if (!forecast.length) return null;

    return(
        <div className="forecast-section fade-in">
            <h3>5-Day Forecast</h3>
            <div className="forecast-list">
                {forecast.map((item)=>(
                    <ForecastCard key={item.dt} item={item} unit={unit}/>
                ))}
            </div>
        </div>
    );
}

export default ForecastList;