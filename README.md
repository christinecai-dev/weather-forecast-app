# Weather Forecast App

A dynamic and responsive weather forecasting application built with React and the OpenWeatherMap API. Users can search for a city, view current weather conditions, switch between Celsius and Fahrenheit, and see a 5-day forecast.

## Features

- Search weather by city name
- View current temperature and weather conditions
- Display humidity, wind speed, and feels-like temperature
- Toggle between Celsius and Fahrenheit
- Show a 5-day forecast
- Responsive layout for desktop and mobile
- Error handling for invalid city names or failed API requests
- Smooth transitions and hover effects for a better user experience

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- OpenWeatherMap API

## Project Structure

```text
weather-app/
├── public/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── ForecastList.jsx
│   │   ├── ForecastCard.jsx
│   │   └── UnitToggle.jsx
│   ├── utils/
│   │   └── formatters.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── package.json
└── README.md
```

## Code Organization

- `App.jsx`
  Main application component. Manages state, handles API requests, and passes data to child components.

- `SearchBar.jsx`
  Handles user input and submits city searches.

- `WeatherCard.jsx`
  Displays the current weather details for the selected city.

- `ForecastList.jsx`
  Renders the 5-day forecast section.

- `ForecastCard.jsx`
  Displays one forecast item for a single day.

- `UnitToggle.jsx`
  Lets the user switch between Celsius and Fahrenheit.

- `formatters.js`
  Contains helper functions for formatting dates and generating weather icon URLs.

- `App.css`
  Contains styling for the app layout, cards, buttons, animations, and responsive design.

- `index.css`
  Contains global styles such as resets and base page styling.

## API Setup

This app uses the OpenWeatherMap API.

1. Create an account at [OpenWeatherMap](https://openweathermap.org/api)
2. Generate an API key
3. Create a `.env` file in the root of the project
4. Add the following line:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Important:
- In Vite, environment variables must begin with `VITE_`
- Do not share your real API key publicly

## Installation and Setup

1. Clone the project or download the files
2. Open the project folder in your terminal
3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

5. Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## How the App Works

1. The user enters a city name in the search bar
2. The app sends a request to the OpenWeatherMap current weather endpoint
3. The app sends another request to the OpenWeatherMap forecast endpoint
4. The current weather data is displayed in the weather card
5. Forecast data is filtered to show one entry per day
6. The user can switch units between Celsius and Fahrenheit
7. When the unit changes, the app fetches the weather again using the selected unit

## API Endpoints Used

Current weather endpoint:
```text
https://api.openweathermap.org/data/2.5/weather
```

Forecast endpoint:
```text
https://api.openweathermap.org/data/2.5/forecast
```

## Error Handling

The app includes error handling for:
- invalid city names
- failed weather or forecast requests
- empty or missing weather data

When an error occurs, the app displays a user-friendly error message instead of broken or outdated weather information.

## Responsive Design and UI

The app uses CSS to create:
- a modern gradient background
- glassmorphism card styling
- hover effects on buttons and forecast cards
- fade-in animations
- responsive layouts for smaller screen sizes using `@media` queries

## Future Improvements

- Add geolocation support
- Show sunrise and sunset times
- Add hourly forecast cards
- Save recent searches
- Add weather background themes based on conditions


