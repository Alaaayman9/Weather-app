import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WeatherData, ForecastData } from '../models/weather';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'YOUR_API_KEY_HERE'; // ضع API key هنا
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient) { }

  getWeather(city: string): Observable<WeatherData> {
    return this.http.get<WeatherData>(
      `${this.baseUrl}/weather?q=${city}&units=metric&appid=${this.apiKey}`
    );
  }

  getForecast(city: string): Observable<ForecastData> {
    return this.http.get<ForecastData>(
      `${this.baseUrl}/forecast?q=${city}&units=metric&appid=${this.apiKey}`
    );
  }

  getWeatherByCoords(lat: number, lon: number): Observable<WeatherData> {
    return this.http.get<WeatherData>(
      `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`
    );
  }
}
