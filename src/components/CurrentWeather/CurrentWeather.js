import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CurrentWeather.css';

const CurrentWeather = ({ data, locationName, locationCoords, onSaveCity, isCurrentCitySaved }) => {
  const navigate = useNavigate();

  if (!data || !data.properties || !data.properties.periods) {
    return (
      <div className="weather-error">
        <p>No weather data available.</p>
      </div>
    );
  }

  // Get current period (today's weather)
  const current = data.properties.periods[0];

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

  const handleCardClick = () => {
    navigate('/details', { 
      state: { 
        locationName,
        locationCoords,
        currentWeather: current
      }
    });
  };

  const handleSaveClick = (e) => {
    e.stopPropagation();
    if (onSaveCity) {
      onSaveCity();
    }
  };

  return (
    <div className="current-weather">
      <div className="weather-card-square clickable-card">
        <div className="card-header">
          <div className="header-top">
            <h3 className="location-name">{locationName}</h3>
            {!isCurrentCitySaved ? (
              <button 
                className="save-city-btn"
                onClick={handleSaveClick}
                title="Save this city"
              >
                ★ Save
              </button>
            ) : (
              <button 
                className="save-city-btn saved"
                title="City is saved"
                disabled
              >
                ✓ Saved
              </button>
            )}
          </div>
          <div className="click-hint">Click card for detailed forecast →</div>
        </div>
        
        <div className="weather-main" onClick={handleCardClick}>
          <div className="weather-icon-large">
            {getWeatherIcon(current.shortForecast)}
          </div>
          <div className="temperature-large">
            {current.temperature}°{current.temperatureUnit}
          </div>
          <div className="condition">
            {current.shortForecast}
          </div>
        </div>

        <div className="weather-details-grid" onClick={handleCardClick}>
          <div className="detail-item">
            <div className="detail-icon">💨</div>
            <div className="detail-info">
              <div className="detail-label">Wind</div>
              <div className="detail-value">{current.windSpeed}</div>
            </div>
          </div>
          
          <div className="detail-item">
            <div className="detail-icon">🧭</div>
            <div className="detail-info">
              <div className="detail-label">Direction</div>
              <div className="detail-value">{current.windDirection}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;