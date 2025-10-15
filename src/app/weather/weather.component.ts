import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { WeatherData, ForecastData } from '../models/weather';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
  city: string = 'Cairo';
  weatherData?: WeatherData;
  forecastData?: ForecastData;
  loading: boolean = false;
  error: string = '';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.getWeather();
  }

  getWeather() {
    if (!this.city.trim()) return;

    this.loading = true;
    this.error = '';

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
        this.getForecast();
      },
      error: (error) => {
        this.error = 'City not found. Please try again.';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  getForecast() {
    this.weatherService.getForecast(this.city).subscribe({
      next: (data) => {
        this.forecastData = data;
      },
      error: (error) => {
        console.error('Forecast error:', error);
      }
    });
  }

  getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          
          this.weatherService.getWeatherByCoords(lat, lon).subscribe({
            next: (data) => {
              this.weatherData = data;
              this.city = data.name;
              this.getForecast();
            },
            error: (error) => {
              this.error = 'Error getting location weather';
            }
          });
        },
        (error) => {
          this.error = 'Location access denied';
        }
      );
    } else {
      this.error = 'Geolocation is not supported by this browser.';
    }
  }

  getWeatherIcon(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  getDayName(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  }
}
