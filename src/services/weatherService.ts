import { WeatherData } from '../types';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  if (!API_KEY) {
    return getMockWeather();
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) throw new Error('Weather fetch failed');
    const data = await response.json();

    return calculateRisk({
      temp: data.main.temp,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      rainProbability: data.rain ? (data.rain['1h'] || data.rain['3h'] || 0) * 10 : 0,
      city: data.name
    });
  } catch (error) {
    console.error('Error fetching weather:', error);
    return getMockWeather();
  }
}

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  if (!API_KEY) {
    return getMockWeather(city);
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) throw new Error('Weather fetch failed');
    const data = await response.json();

    return calculateRisk({
      temp: data.main.temp,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      rainProbability: data.rain ? (data.rain['1h'] || data.rain['3h'] || 0) * 10 : 0,
      city: data.name
    });
  } catch (error) {
    console.error('Error fetching weather by city:', error);
    return getMockWeather(city);
  }
}

function calculateRisk(data: Partial<WeatherData>): WeatherData {
  const { temp = 25, humidity = 60, rainProbability = 0, windSpeed = 5, city = 'Unknown' } = data;
  
  let riskLevel: WeatherData['riskLevel'] = 'Low';
  let recommendation = 'Weather conditions are safe. Continue regular monitoring.';

  // Specific logic from user request
  if (rainProbability > 0 && humidity > 85) {
    riskLevel = 'Critical';
    recommendation = 'Immediate treatment required to stop rapid disease spread. High moisture and rain are perfect for pathogens.';
  } 
  else if (humidity > 80 && temp >= 20 && temp <= 32) {
    riskLevel = 'High';
    recommendation = 'Apply neem oil and avoid overwatering. Warm, humid conditions are high risk for fungal growth.';
  } 
  else if (humidity >= 60 && humidity <= 80) {
    riskLevel = 'Medium';
    recommendation = 'Monitor leaves regularly. Moderate humidity may lead to early disease symptoms.';
  }

  // Final check for Low if not caught
  if (riskLevel === 'Low') {
    recommendation = 'Weather conditions are safe.';
  }

  return {
    temp: Math.round(temp),
    humidity,
    rainProbability: Math.min(100, Math.round(rainProbability)),
    windSpeed: parseFloat(windSpeed.toFixed(1)),
    riskLevel,
    recommendation,
    city
  };
}

function getMockWeather(city = 'Farmer Field'): WeatherData {
  // Mock data that looks realistic for a high risk scenario for demo purposes
  return calculateRisk({
    temp: 29,
    humidity: 88,
    rainProbability: 72,
    windSpeed: 8.5,
    city
  });
}
