import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private myApiKey = '9ebbba3cdfae4ca39f7b4e187cb3a1bc'; 

  constructor(private http: HttpClient) { }

  // Función para el clima 
  getWeather(lat: number, lon: number) {
    const weatherKey = '45692228a03447c8ed27ff9b929457fa'; 
    return this.http.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${weatherKey}&units=metric`);
  }

  // Función para personajes 
  getCharacters(name?: string) {
    let url = 'https://dragonball-api.com/api/characters';
    if (name) url += `?name=${name}`;
    return this.http.get(url);
  }

  // Funcion para noticias
  getNoticias() {
    // Buscamos noticias sobre Dragon Ball en español
    const url = `https://newsapi.org/v2/everything?q=Dragon+Ball&language=es&apiKey=${this.myApiKey}`;
    return this.http.get(url);
  }
}