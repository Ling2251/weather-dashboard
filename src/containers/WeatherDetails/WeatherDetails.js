import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './WeatherDetails.css';

const WeatherDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { locationName, locationCoords, currentWeather } = location.state || {};
  
  const [detailedData, setDetailedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetailedWeather = async () => {
      if (!locationCoords) {
        setError('No location data available');
        setLoading(false);
        return;
      }

      try {
        const pointsResponse = await fetch(
          `https://api.weather.gov/points/${locationCoords.lat},${locationCoords.lng}`
        );
        
        if (!pointsResponse.ok) {
          throw new Error('Failed to fetch detailed weather data');
        }
        
        const pointsData = await pointsResponse.json();
        
        const hourlyResponse = await fetch(pointsData.properties.forecastHourly);
        const hourlyData = await hourlyResponse.json();
        
        const detailedResponse = await fetch(pointsData.properties.forecast);
        const detailedForecast = await detailedResponse.json();

        setDetailedData({
          hourly: hourlyData,
          detailed: detailedForecast,
          station: pointsData.properties.observationStations
        });
      } catch (error) {
        console.error('Error fetching detailed weather:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetailedWeather();
  }, [locationCoords]);

  const handleBackClick = () => {
    navigate('/');
  };

  const groupForecastByDay = (periods) => {
    const grouped = [];
    for (let i = 0; i < periods.length; i += 2) {
      if (i + 1 < periods.length) {
        grouped.push({
          day: periods[i],
          night: periods[i + 1]
        });
      } else {
        grouped.push({
          day: periods[i],
          night: null
        });
      }
    }
    return grouped.slice(0, 7);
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  const getShortDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!location.state) {
    return (
      <div className="weather-details">
        <div className="details-header">
          <button onClick={handleBackClick} className="back-button">← Back to Dashboard</button>
          <h1>Weather Details</h1>
        </div>
        <div className="error-state">
          <p>No weather data available. Please go back and select a location.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="weather-details">
        <div className="details-header">
          <button onClick={handleBackClick} className="back-button">← Back to Dashboard</button>
          <h1>Weather Details</h1>
        </div>
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading detailed weather information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-details">
        <div className="details-header">
          <button onClick={handleBackClick} className="back-button">← Back to Dashboard</button>
          <h1>Weather Details</h1>
        </div>
        <div className="error-state">
          <h3>Unable to load detailed weather</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const groupedForecast = detailedData?.detailed ? 
    groupForecastByDay(detailedData.detailed.properties.periods.slice(0, 14)) : [];

  return (
    <div className="weather-details">
      <div className="details-header">
        <button onClick={handleBackClick} className="back-button">← Back to Dashboard</button>
        <h1>Detailed Weather - {locationName}</h1>
      </div>

      <div className="details-content">
        {/* Current Conditions - Compact Version */}
        {currentWeather && (
          <section className="detail-section compact">
            <h2>Current Conditions</h2>
            <div className="current-conditions-compact">
              <div className="conditions-main">
                <div className="conditions-temp">{currentWeather.temperature}°{currentWeather.temperatureUnit}</div>
                <div className="conditions-icon">{getWeatherIcon(currentWeather.shortForecast)}</div>
                <div className="conditions-text">{currentWeather.shortForecast}</div>
              </div>
              <div className="conditions-details">
                <div className="condition-detail">
                  <span className="detail-label">Wind:</span>
                  <span className="detail-value">{currentWeather.windSpeed} {currentWeather.windDirection}</span>
                </div>
              </div>
              <div className="conditions-forecast">
                <p>{currentWeather.detailedForecast}</p>
              </div>
            </div>
          </section>
        )}

        {/* Hourly Forecast - Compact Version */}
        {detailedData?.hourly && (
          <section className="detail-section compact">
            <h2>Hourly Forecast</h2>
            <div className="hourly-forecast-compact">
              {detailedData.hourly.properties.periods.slice(0, 12).map((hour, index) => (
                <div key={index} className="hourly-item-compact">
                  <div className="hour-time-compact">
                    {new Date(hour.startTime).toLocaleTimeString('en-US', { 
                      hour: 'numeric',
                      hour12: true 
                    })}
                  </div>
                  <div className="hour-temp-compact">{hour.temperature}°</div>
                  <div className="hour-icon-compact">{getWeatherIcon(hour.shortForecast)}</div>
                  <div className="hour-wind-compact">{hour.windSpeed}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Extended Forecast in Card Form */}
        {groupedForecast.length > 0 && (
          <section className="detail-section">
            <h2>Extended Forecast</h2>
            <div className="extended-forecast-cards">
              {groupedForecast.map((day, index) => (
                <div key={index} className="forecast-day-card">
                  <div className="card-header">
                    <h3 className="day-title">
                      {index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : 
                       getShortDate(day.day.startTime)}
                    </h3>
                    <div className="full-date">{formatDate(day.day.startTime)}</div>
                  </div>
                  
                  <div className="day-night-container">
                    {/* Day Forecast */}
                    <div className="forecast-period day-forecast">
                      <div className="period-header">
                        <div className="period-title">Day</div>
                        <div className="period-icon">{getWeatherIcon(day.day.shortForecast)}</div>
                      </div>
                      <div className="period-temp">{day.day.temperature}°{day.day.temperatureUnit}</div>
                      <div className="period-condition">{day.day.shortForecast}</div>
                      <div className="period-description">{day.day.detailedForecast}</div>
                      <div className="period-details">
                        <div className="detail-line">
                          <span className="detail-icon">💨</span>
                          <span className="detail-text">{day.day.windSpeed} {day.day.windDirection}</span>
                        </div>
                      </div>
                    </div>

                    {/* Night Forecast */}
                    {day.night && (
                      <div className="forecast-period night-forecast">
                        <div className="period-header">
                          <div className="period-title">Night</div>
                          <div className="period-icon">{getWeatherIcon(day.night.shortForecast)}</div>
                        </div>
                        <div className="period-temp">{day.night.temperature}°{day.night.temperatureUnit}</div>
                        <div className="period-condition">{day.night.shortForecast}</div>
                        <div className="period-description">{day.night.detailedForecast}</div>
                        <div className="period-details">
                          <div className="detail-line">
                            <span className="detail-icon">💨</span>
                            <span className="detail-text">{day.night.windSpeed} {day.night.windDirection}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default WeatherDetails;