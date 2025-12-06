import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import './WeatherMap.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const WeatherMap = ({ location, locationName, weatherData }) => {
  const [activeLayer, setActiveLayer] = useState('map'); // 'map' or 'precipitation'

  if (!location || !location.lat || !location.lng) {
    return (
      <div className="map-error">
        <p>No location data available for map</p>
      </div>
    );
  }

  const position = [location.lat, location.lng];
  
  // Get current weather for popup
  const currentWeather = weatherData?.properties?.periods?.[0];

  // Base map (always visible)
  const baseMapLayer = {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors',
    opacity: 1
  };

  // Overlay layers (shown on top of basemap)
  const overlayLayers = {
    map: null, // No overlay for regular map
    precipitation: {
      name: 'Rain & Snow',
      url: 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/{z}/{x}/{y}.png',
      attribution: 'NOAA / Iowa State University',
      opacity: 0.7
    }
  };

  const activeOverlay = overlayLayers[activeLayer];

  // Set appropriate zoom levels for each view
  const getZoomLevel = () => {
    if (activeLayer === 'map') return 11; // More zoomed in for map view
    if (activeLayer === 'precipitation') return 7; // Wider view for radar
    return 10; // Default
  };

  return (
    <div className="weather-map">
      <div className="map-header">
        <h3>Weather Map & Radar</h3>
        <div className="layer-controls">
          <button
            className={`layer-btn ${activeLayer === 'map' ? 'active' : ''}`}
            onClick={() => setActiveLayer('map')}
          >
            Map View
          </button>
          <button
            className={`layer-btn ${activeLayer === 'precipitation' ? 'active' : ''}`}
            onClick={() => setActiveLayer('precipitation')}
          >
            Rain & Snow
          </button>
        </div>
      </div>
      
      <div className="map-container">
        <MapContainer
          center={position}
          zoom={getZoomLevel()}
          scrollWheelZoom={true}
          style={{ height: '400px', width: '100%' }} // Increased height and full width
          className="wide-map" // Added class for additional styling
        >
          {/* Always show the base map */}
          <TileLayer
            attribution={baseMapLayer.attribution}
            url={baseMapLayer.url}
            opacity={baseMapLayer.opacity}
          />
          
          {/* Show overlay layer if selected */}
          {activeOverlay && (
            <TileLayer
              attribution={activeOverlay.attribution}
              url={activeOverlay.url}
              opacity={activeOverlay.opacity}
            />
          )}
          
          <Marker position={position}>
            <Popup>
              <div className="map-popup">
                <strong>{locationName}</strong>
                <br />
                📍 {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                {currentWeather && (
                  <>
                    <br />
                    🌡️ {currentWeather.temperature}°{currentWeather.temperatureUnit}
                    <br />
                    {currentWeather.shortForecast}
                    <br />
                    💨 {currentWeather.windSpeed} {currentWeather.windDirection}
                  </>
                )}
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      
      <div className="map-legend">
        {activeLayer === 'precipitation' && (
          <div className="layer-info">
            <strong>Precipitation Radar (NOAA)</strong>
            <p>Real-time radar showing rain, snow, and storm patterns across the US.</p>
            <div className="legend-items">
              <div className="legend-item">
                <span className="color-swatch light"></span>
                <span>Light Precipitation</span>
              </div>
              <div className="legend-item">
                <span className="color-swatch moderate"></span>
                <span>Moderate</span>
              </div>
              <div className="legend-item">
                <span className="color-swatch heavy"></span>
                <span>Heavy</span>
              </div>
            </div>
          </div>
        )}
        {activeLayer === 'map' && (
          <div className="layer-info">
            <strong>Map View</strong>
            <p>Standard map with geographical features and location marker.</p>
          </div>
        )}
      </div>
      
      <div className="map-footer">
        <small>Leaflet | {activeOverlay ? activeOverlay.attribution : baseMapLayer.attribution}</small>
      </div>
    </div>
  );
};

export default WeatherMap;