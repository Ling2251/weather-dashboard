import React, { useState, useEffect } from 'react';
import './WeatherAlerts.css';

const WeatherAlerts = ({ location }) => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [expandedAlert, setExpandedAlert] = useState(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      if (!location || !location.lat || !location.lng) return;
      
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.weather.gov/alerts/active?point=${location.lat},${location.lng}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch weather alerts');
        }
        
        const data = await response.json();
        setAlerts(data.features || []);
      } catch (err) {
        setError('Unable to load weather alerts at this time');
        console.error('Error fetching alerts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
    
    const intervalId = setInterval(fetchAlerts, 5 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, [location]);

  const getSeverityColor = (severity) => {
    const sev = severity?.toLowerCase();
    switch (sev) {
      case 'extreme': return '#dc3545'; // Red
      case 'severe': return '#dc3545'; // Also red for severe
      case 'moderate': return '#ffc107'; // Yellow
      case 'minor': return '#28a745'; // Green
      default: return '#6c757d'; // Gray
    }
  };

  const toggleAlert = (alertId) => {
    setExpandedAlert(expandedAlert === alertId ? null : alertId);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="weather-alerts">
        <div className="alerts-header">
          <h3>Weather Alerts</h3>
          <span className="alerts-count">Loading...</span>
        </div>
        <div className="alerts-loading">
          <div className="spinner"></div>
          <p>Checking for alerts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-alerts">
        <div className="alerts-header">
          <h3>Weather Alerts</h3>
          <span className="alerts-count">Error</span>
        </div>
        <div className="alerts-error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const urgentAlerts = alerts.filter(a => 
    a.properties.severity?.toLowerCase() === 'extreme' || 
    a.properties.severity?.toLowerCase() === 'severe'
  );

  return (
    <div className="weather-alerts">
      <div className="alerts-header">
        <h3>Weather Alerts</h3>
        {alerts.length > 0 && (
          <span className="alerts-count">
            {urgentAlerts.length > 0 && (
              <span className="urgent-badge">
                <span className="exclamation">!</span> {urgentAlerts.length} URGENT
              </span>
            )}
            <span className="total-alerts">{alerts.length} active</span>
          </span>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="no-alerts">
          <div className="no-alerts-icon">✅</div>
          <p>No active weather alerts for this location.</p>
          <small className="alerts-hint">All clear! Check back for updates.</small>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert, index) => {
            const props = alert.properties;
            const isUrgent = props.severity?.toLowerCase() === 'extreme' || 
                            props.severity?.toLowerCase() === 'severe';
            const isExpanded = expandedAlert === index;
            const severityColor = getSeverityColor(props.severity);
            
            return (
              <div 
                key={index} 
                className={`alert-card ${isUrgent ? 'urgent' : ''} ${isExpanded ? 'expanded' : ''}`}
                style={{ borderLeftColor: severityColor }}
              >
                <div 
                  className="alert-summary"
                  onClick={() => toggleAlert(index)}
                >
                  <div className="alert-severity">
                    {isUrgent ? (
                      <div className="urgent-icon-container">
                        <span className="urgent-icon">!</span>
                      </div>
                    ) : (
                      <span 
                        className="severity-badge"
                        style={{ backgroundColor: severityColor }}
                      >
                        {props.severity || 'Alert'}
                      </span>
                    )}
                  </div>
                  <div className="alert-info">
                    <h4 className="alert-title">
                      {isUrgent && <span className="title-exclamation">!</span>}
                      {props.event}
                    </h4>
                    <p className="alert-headline">{props.headline}</p>
                  </div>
                  <button className="alert-toggle">
                    {isExpanded ? '▼' : '▶'}
                  </button>
                </div>
                
                {isExpanded && (
                  <div className="alert-details">
                    <p className="alert-description">{props.description}</p>
                    <div className="alert-meta">
                      <div className="meta-item">
                        <span className="meta-label">Issued:</span>
                        <span className="meta-value">{formatDate(props.effective)}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Expires:</span>
                        <span className="meta-value">{formatDate(props.expires)}</span>
                      </div>
                      {props.instruction && (
                        <div className="meta-item full-width">
                          <span className="meta-label">Instructions:</span>
                          <span className="meta-value">{props.instruction}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WeatherAlerts;