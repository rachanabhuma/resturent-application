// src/WeatherCard.js
import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ time, temperature, condition }) => {
  return (
    <div className="weather-card">
      <div className="time">{time}</div>
      <div className="temperature">{temperature}°</div>
      <div className="condition">{condition}</div>
    </div>
  );
};

export default WeatherCard;
