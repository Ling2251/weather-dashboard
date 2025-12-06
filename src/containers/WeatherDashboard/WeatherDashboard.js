import React, { useState, useEffect } from 'react';
import SearchBar from '../../components/SearchBar/SearchBar';
import CurrentWeather from '../../components/CurrentWeather/CurrentWeather';
import Forecast from '../../components/Forecast/Forecast';
import SavedCities from '../../components/SavedCities/SavedCities';
import WeatherMap from '../../components/WeatherMap/WeatherMap';
import WeatherAlerts from '../../components/WeatherAlerts/WeatherAlerts';
import useLocalStorage from '../../location/useLocalStorage';
import './WeatherDashboard.css';

const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [location, setLocation] = useState({ 
    lat: 34.0522, 
    lng: -118.2437,
    name: 'Los Angeles, California, USA'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('current');
  const [savedCities, setSavedCities] = useLocalStorage('savedCities', []);

  // Fetch weather data when location changes
  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // First, get the grid point for the location
        const pointsResponse = await fetch(
          `https://api.weather.gov/points/${location.lat},${location.lng}`
        );
        
        if (!pointsResponse.ok) {
          throw new Error('Failed to fetch location data from weather service');
        }
        
        const pointsData = await pointsResponse.json();
        
        // Then get the forecast
        const forecastResponse = await fetch(pointsData.properties.forecast);
        
        if (!forecastResponse.ok) {
          throw new Error('Failed to fetch forecast data');
        }
        
        const forecastData = await forecastResponse.json();
        setWeatherData(forecastData);
      } catch (error) {
        console.error('Error fetching weather data:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  const handleLocationChange = (newLocation) => {
    setLocation(newLocation);
    setActiveTab('current');
  };

  const handleCitySelect = (city) => {
    setLocation(city);
    setActiveTab('current');
  };

  const addCurrentCity = () => {
    if (!location) return;

    // Check if city is already saved
    const isAlreadySaved = savedCities.some(
      city => city.lat === location.lat && city.lng === location.lng
    );

    if (!isAlreadySaved) {
      const newCity = {
        ...location,
        id: Date.now(),
        addedAt: new Date().toISOString()
      };
      setSavedCities(prev => [newCity, ...prev]);
    }
  };

  const removeCity = (cityId) => {
    setSavedCities(prev => prev.filter(city => city.id !== cityId));
  };

  return (
    <div className="weather-dashboard">
      <header className="dashboard-header">
        <h1>WeatherFlow Dashboard</h1>
        <SearchBar onLocationChange={handleLocationChange} />
      </header>
      
      <main className="dashboard-main">
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}
        
        {error && (
          <div className="error-state">
            <h3>Unable to load weather data</h3>
            <p>{error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}
        
        {weatherData && !loading && !error && (
          <div className="weather-content">
            <div className="left-sidebar">
              <div className="sidebar-tabs">
                <button 
                  className={`tab-button ${activeTab === 'current' ? 'active' : ''}`}
                  onClick={() => setActiveTab('current')}
                >
                  Current Weather
                </button>
                <button 
                  className={`tab-button ${activeTab === 'saved' ? 'active' : ''}`}
                  onClick={() => setActiveTab('saved')}
                >
                  Saved Cities ({savedCities.length})
                </button>
              </div>
              
              <div className="tab-content">
                {activeTab === 'current' ? (
                  <div className="current-weather-section">
                    <CurrentWeather 
                      data={weatherData} 
                      locationName={location.name} 
                      locationCoords={location}
                      onSaveCity={addCurrentCity}
                      isCurrentCitySaved={savedCities.some(
                        city => city.lat === location.lat && city.lng === location.lng
                      )}
                    />
                    {/* Weather Alerts moved here - BELOW Current Weather */}
                    <WeatherAlerts location={location} />
                  </div>
                ) : (
                  <SavedCities 
                    savedCities={savedCities}
                    currentLocation={location}
                    onCitySelect={handleCitySelect}
                    onRemoveCity={removeCity}
                    onAddCurrentCity={addCurrentCity}
                  />
                )}
              </div>
            </div>
            
            <div className="right-content">
              <Forecast data={weatherData} />
              <WeatherMap 
                location={location}
                locationName={location.name}
                weatherData={weatherData}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default WeatherDashboard;