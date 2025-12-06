import React, { useState, useRef } from 'react';
import './SearchBar.css';

const SearchBar = ({ onLocationChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Enhanced geocoding API that returns multiple results
  const geocodeCity = async (cityName) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}&limit=5`
      );
      const data = await response.json();
      
      if (data && data.length > 0) {
        return data.map(result => ({
          lat: parseFloat(result.lat),
          lng: parseFloat(result.lon),
          name: result.display_name,
          type: result.type,
          importance: result.importance
        }));
      }
      return [];
    } catch (error) {
      console.error('Geocoding error:', error);
      return [];
    }
  };

  // Reverse geocoding - convert coordinates to city name
  const reverseGeocode = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`
      );
      const data = await response.json();
      
      if (data && data.display_name) {
        return data.display_name;
      }
      return `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
    }
  };

  // Close dropdown when clicking outside
  const handleClickOutside = (event) => {
    if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      alert('Please enter a city name');
      return;
    }

    setIsLoading(true);

    try {
      const locations = await geocodeCity(searchTerm);
      
      if (locations.length > 0) {
        if (locations.length === 1) {
          // If only one result, use it directly
          onLocationChange(locations[0]);
          setSearchTerm('');
          setShowDropdown(false);
        } else {
          // If multiple results, show dropdown
          setSearchResults(locations);
          setShowDropdown(true);
        }
      } else {
        alert(`Could not find location: "${searchTerm}". Please try a different city name.`);
        setShowDropdown(false);
      }
    } catch (error) {
      alert('Error searching for location. Please try again.');
      console.error('Search error:', error);
      setShowDropdown(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResultSelect = (location) => {
    onLocationChange(location);
    setSearchTerm('');
    setShowDropdown(false);
    setSearchResults([]);
    inputRef.current?.focus();
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    // Hide dropdown when user starts typing again
    if (showDropdown) {
      setShowDropdown(false);
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowDropdown(false);
      inputRef.current?.focus();
    }
  };

  const handleDropdownMouseDown = (e) => {
    e.preventDefault();
  };

  const useCurrentLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          const locationName = await reverseGeocode(latitude, longitude);
          onLocationChange({ 
            lat: latitude, 
            lng: longitude,
            name: locationName
          });
        } catch (error) {
          console.error('Error reverse geocoding:', error);
          onLocationChange({ 
            lat: latitude, 
            lng: longitude,
            name: `Your Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`
          });
        } finally {
          setIsLoading(false);
          setShowDropdown(false);
        }
      },
      (error) => {
        console.error('Error getting location:', error);
        let errorMessage = 'Unable to get your location. ';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += 'Please allow location access in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage += 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage += 'Location request timed out.';
            break;
          default:
            errorMessage += 'An unknown error occurred.';
        }
        
        alert(errorMessage);
        setIsLoading(false);
      },
      {
        timeout: 10000,
        enableHighAccuracy: true
      }
    );
  };

  return (
    <div className="search-bar" ref={searchContainerRef}>
      <form onSubmit={handleSearch} className="search-form">
        <div className="input-group">
          <div className="search-input-container">
            <input
              ref={inputRef}
              type="text"
              placeholder="Enter city name (e.g., Seattle)"
              value={searchTerm}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyDown}
              className="search-input"
              disabled={isLoading}
              autoComplete="off"
            />
            {showDropdown && searchResults.length > 0 && (
              <div 
                className="search-dropdown"
                onMouseDown={handleDropdownMouseDown}
              >
                {searchResults.map((result, index) => (
                  <div
                    key={index}
                    className="dropdown-item"
                    onClick={() => handleResultSelect(result)}
                  >
                    <div className="location-name">{result.name}</div>
                    <div className="location-type">{result.type}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button 
            type="submit" 
            className="search-button"
            disabled={isLoading || !searchTerm.trim()}
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>
      
      <div className="button-group">
        <button 
          onClick={useCurrentLocation} 
          className="location-button"
          disabled={isLoading}
        >
          {isLoading ? 'Getting Location...' : 'Use My Location'}
        </button>
      </div>
      
      <div className="search-hint">
        <p>Enter a city name and click Search</p>
        {showDropdown && searchResults.length > 1 && (
          <p className="multiple-results-hint">Multiple locations found. Please select one from the dropdown.</p>
        )}
      </div>
    </div>
  );
};

export default SearchBar;