import React from 'react';
import './Forecast.css';

const Forecast = ({ data }) => {
  if (!data || !data.properties || !data.properties.periods) {
    return (
      <div className="forecast-error">
        <p>No forecast data available.</p>
      </div>
    );
  }

  // Get all periods (both day and night)
  const allPeriods = data.properties.periods;
  
  // Filter to get only daytime periods (or the first period if we can't determine)
  const daytimePeriods = allPeriods.filter(period => 
    !period.name.toLowerCase().includes('night')
  ).slice(0, 7); // Get first 7 daytime periods

  // If no daytime periods found, use the first 7 periods
  const forecastPeriods = daytimePeriods.length > 0 ? daytimePeriods : allPeriods.slice(0, 7);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getWeatherIcon = (forecast) => {
    const lowerForecast = forecast.toLowerCase();
    
    if (lowerForecast.includes('sunny') || lowerForecast.includes('clear')) {
      return '☀️';
    } else if (lowerForecast.includes('cloud')) {
      return '☁️';
    } else if (lowerForecast.includes('rain') || lowerForecast.includes('shower')) {
      return '🌧️';
    } else if (lowerForecast.includes('snow')) {
      return '❄️';
    } else if (lowerForecast.includes('storm') || lowerForecast.includes('thunder')) {
      return '⛈️';
    } else if (lowerForecast.includes('fog') || lowerForecast.includes('mist')) {
      return '🌫️';
    } else {
      return '🌈';
    }
  };

  return (
    <div className="forecast">
      <h2>7-Day Forecast</h2>
      <div className="forecast-cards">
        {forecastPeriods.map((period, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-date">
              {formatDate(period.startTime)}
            </div>
            <div className="forecast-icon">
              {getWeatherIcon(period.shortForecast)}
            </div>
            <div className="forecast-temp">
              {period.temperature}°{period.temperatureUnit}
            </div>
            <div className="forecast-condition">
              {period.shortForecast}
            </div>
            <div className="forecast-details">
              <div className="forecast-wind">
                💨 {period.windSpeed} {period.windDirection}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;