import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TaskService } from '../services/task.service';
import { addIcons } from 'ionicons'; 
import { searchOutline } from 'ionicons/icons'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]
})
export class HomePage {

  constructor(private taskService: TaskService, private router: Router) {
    addIcons({ searchOutline });
  }

  irANoticias() {
   
    this.router.navigate(['/noticias']);
  }
  
  ionViewDidEnter() {
    this.obtenerClimaManual();
    this.cargarPersonajesPredeterminados();
  }

  obtenerClimaManual() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.taskService.getWeather(pos.coords.latitude, pos.coords.longitude).subscribe({
          next: (data: any) => {
            const elemento = document.getElementById('clima-texto');
            if (elemento) {
              
              elemento.innerText = ` ${data.name}: ${data.main.temp}°C`;
            }
          },
          error: (err) => console.error("Error al obtener clima", err)
        });
      },
      (error) => {
        const elemento = document.getElementById('clima-texto');
        if (elemento) elemento.innerText = " Clima no disponible";
      }
    );
  }

  dibujarTabla(personajes: any[]) {
    const tabla = document.getElementById('tabla-cuerpo');
    if (tabla) {
      tabla.innerHTML = "";

      // La API de Dragon Ball devuelve un array o un objeto según la búsqueda :=)
      const lista = Array.isArray(personajes) ? personajes : [personajes];

      for (let i = 0; i < lista.length; i++) {
        const p = lista[i];
        const fila = `
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="text-align: center; padding: 5px;">
              <img src="${p.image}" style="width: 50px; height: auto;">
            </td>
            <td style="padding: 5px;"><b>${p.name}</b></td>
            <td style="padding: 5px;">${p.ki || 'N/A'} - ${p.race || 'Desconocida'}</td>
          </tr>
        `;
        tabla.innerHTML += fila;
      }
    }
  }

  cargarPersonajesPredeterminados() {
    this.taskService.getCharacters().subscribe((res: any) => {
      this.dibujarTabla(res.items || res);
    });
  }

  buscarManual() {
    const input = document.getElementById('buscador') as HTMLInputElement;
    const valor = input.value;

    if (valor.trim() === "") {
      this.cargarPersonajesPredeterminados();
      return;
    }

    this.taskService.getCharacters(valor).subscribe((res: any) => {
      this.dibujarTabla(res);
    });
  }
}