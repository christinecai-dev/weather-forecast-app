export function convertTemperature(temp, unit){
    if (unit === 'metric') return Math.round(temp);
    return Math.round ((temp*9)/5 +32);
}

export function formatDay(dateText){
    return new Date(dateText).toLocaleDateString('en-US', {//converts into a date object and formats it nicely
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });
}

export function getWeatherIconUrl(icon){
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}