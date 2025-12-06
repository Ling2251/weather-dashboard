import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import WeatherDashboard from './containers/WeatherDashboard/WeatherDashboard';
import WeatherDetails from './containers/WeatherDetails/WeatherDetails';

function App() {
  // Debug localStorage on app start
  React.useEffect(() => {
    const savedCities = localStorage.getItem('savedCities');
    console.log('App mounted - savedCities in localStorage:', savedCities);
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<WeatherDashboard />} />
          <Route path="/details" element={<WeatherDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;