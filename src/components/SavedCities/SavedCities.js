import React from 'react';
import './SavedCities.css';

const SavedCities = ({ savedCities, currentLocation, onCitySelect, onRemoveCity, onAddCurrentCity }) => {
  const handleCityClick = (city) => {
    onCitySelect(city);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isCurrentCitySaved = savedCities.some(
    city => city.lat === currentLocation?.lat && city.lng === currentLocation?.lng
  );

  return (
    <div className="saved-cities">
      <div className="saved-cities-header">
        <h3>Saved Cities</h3>
        {currentLocation && !isCurrentCitySaved && (
          <button 
            className="add-current-btn"
            onClick={onAddCurrentCity}
            title={`Save ${currentLocation.name}`}
          >
            + Add Current
          </button>
        )}
      </div>

      {savedCities.length === 0 ? (
        <div className="empty-state">
          <p>No saved cities yet.</p>
          {currentLocation && (
            <button 
              className="add-current-btn primary"
              onClick={onAddCurrentCity}
            >
              Save Current Location
            </button>
          )}
          <p className="hint">Save cities to quickly access their weather</p>
        </div>
      ) : (
        <div className="cities-list">
          {savedCities.map(city => (
            <div 
              key={city.id} 
              className={`city-item ${
                currentLocation?.lat === city.lat && currentLocation?.lng === city.lng ? 'active' : ''
              }`}
              onClick={() => handleCityClick(city)}
            >
              <div className="city-info">
                <div className="city-name">{city.name}</div>
                <div className="city-coords">
                  {city.lat.toFixed(4)}, {city.lng.toFixed(4)}
                </div>
                <div className="city-added">
                  Added: {formatDate(city.addedAt)}
                </div>
              </div>
              <button 
                className="remove-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveCity(city.id);
                }}
                title="Remove city"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedCities;