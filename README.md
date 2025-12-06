# 🌤️ WeatherFlow Dashboard

## 📋 Project Overview

**WeatherFlow Dashboard** is a responsive React web application that provides real-time weather information and forecasts using the National Weather Service (NWS) API. The application features a clean, focused dashboard interface that presents essential weather metrics in an easily digestible format.

## ✨ Features

### ✅ **Core Features (from Design Spec)**
1. **Current Weather Display** 
   - Real-time temperature, wind speed/direction, and conditions
   - Interactive weather icons
   - Clickable cards for detailed views

2. **7-Day Forecast**
   - Daily weather predictions with temperatures
   - Weather condition icons
   - Wind information for each day

3. **Location Search & Geolocation**
   - City name search with autocomplete suggestions
   - "Use My Location" button for instant local weather
   - Recent search history via Saved Cities

4. **Weather Alerts & Notifications**
   - Real-time severe weather alerts from NWS
   - Red alert indicators with exclamation marks for urgent warnings
   - Expandable alert cards with detailed information

### 🎁 **Bonus Features**
5. **Interactive Weather Map & Radar**
   - Toggle between Map View and Radar View
   - OpenStreetMap integration
   - Location markers with weather popups

6. **Saved Cities Management**
   - Save frequently accessed locations
   - Quick switching between saved cities
   - Local storage persistence

7. **Detailed Weather View**
   - Hourly forecast breakdown
   - Extended 7-day forecast with day/night cards
   - Comprehensive weather details

## 🛠️ Technology Stack

- **Frontend**: React 18, React Router DOM
- **Mapping**: Leaflet, React-Leaflet
- **APIs**: 
  - National Weather Service (NWS) API - Primary weather data
  - Nominatim OpenStreetMap API - Geocoding
  - OpenStreetMap - Map tiles
- **Styling**: CSS Modules, Flexbox, CSS Grid
- **State Management**: React Hooks (useState, useEffect)
- **Local Storage**: Custom hooks for data persistence

## 📁 Project Structure

```
weather-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── CurrentWeather/      # Current conditions display
│   │   ├── Forecast/           # 7-day forecast component
│   │   ├── SearchBar/          # Location search with autocomplete
│   │   ├── WeatherAlerts/      # Weather warnings & notifications
│   │   ├── WeatherMap/         # Interactive map & radar
│   │   └── SavedCities/        # Saved locations management
│   ├── containers/
│   │   ├── WeatherDashboard/   # Main dashboard layout
│   │   └── WeatherDetails/     # Detailed weather page
│   ├── location/
│   │   └── useLocalStorage.js  # Custom hook for local storage
│   ├── App.js                  # Main app with routing
│   └── index.js                # App entry point
└── README.md


## 📱 How to Use

1. **Search for a Location**
   - Enter a city name in the search bar
   - Use autocomplete suggestions for accuracy
   - Click "Use My Location" for automatic detection

2. **View Current Weather**
   - See temperature, conditions, and wind information
   - Click the weather card for detailed hourly forecast

3. **Check 7-Day Forecast**
   - Scroll through daily predictions
   - View day/night temperatures and conditions

4. **Monitor Weather Alerts**
   - Look for red alert badges with exclamation marks
   - Click alerts to expand for detailed information

5. **Use Interactive Map**
   - Toggle between Map View and Radar View
   - Click location markers for weather popups

6. **Save Favorite Cities**
   - Click "★ Save" on current weather cards
   - Switch between saved cities using the tab

## 🔧 API Integration

The app integrates with multiple APIs:

- **NWS API**: Provides weather forecasts, alerts, and observations
- **OpenStreetMap Nominatim**: Handles location geocoding
- **OpenStreetMap Tiles**: Serves map imagery
- **Iowa State University**: Radar imagery (US only)

## 📊 Design Principles

- **Mobile-First**: Fully responsive across all device sizes
- **Clean Interface**: Minimalist design focusing on essential data
- **Intuitive Navigation**: Clear tab structure and button hierarchy
- **Visual Hierarchy**: Color-coded alerts and clear typography
- **Performance**: Efficient API calls and local caching


## 🙏 Acknowledgments

- National Weather Service for providing free weather data
- OpenStreetMap contributors for map data
- Iowa State University for radar imagery
- React and Leaflet communities for excellent libraries
