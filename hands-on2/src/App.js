import { useState } from 'react';
import './App.css';

const API_KEY = "1d15545619af4a7d8a6708de354358fe";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (event) => {
    event.preventDefault();
    if (!city.trim()) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found');
        }
        throw new Error(data.message || 'Unable to fetch weather data');
      }

      setWeather({
        city: data.name,
        temperature: data.main.temp,
        condition: data.weather[0].main,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <main className="weather-card">
        <h1>Weather Search</h1>
        <form onSubmit={fetchWeather}>
          <label htmlFor="city-input">City name</label>
          <input
            id="city-input"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
          />
          <button type="submit">Get Weather</button>
        </form>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-result">
            <p>
              <strong>City Name:</strong> {weather.city}
            </p>
            <p>
              <strong>Temperature:</strong> {weather.temperature} °C
            </p>
            <p>
              <strong>Weather Condition:</strong> {weather.condition}
            </p>
          </div>
        )}

        
      </main>
    </div>
  );
}

export default App;
