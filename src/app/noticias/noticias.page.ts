import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-noticias',
  templateUrl: './noticias.page.html',
  styleUrls: ['./noticias.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class NoticiasPage {

  constructor(private taskService: TaskService) {}

  ionViewDidEnter() {
    this.cargarNoticias();
  }

  cargarNoticias() {
    this.taskService.getNoticias().subscribe({
      next: (res: any) => {
        const contenedor = document.getElementById('contenedor-noticias');
        if (contenedor) {
          contenedor.innerHTML = ""; 
          
          const articulos = res.articles;

          for (let i = 0; i < articulos.length; i++) {
            const n = articulos[i];
            
            // Si la noticia no tiene imagen, ponemos una de Dragon Ball por defecto
            const imagen = n.urlToImage ? n.urlToImage : 'https://dragonball-api.com/api/characters/1';

            // Diseño tarjeta
            const tarjeta = `
              <div style="margin: 15px; border: 3px solid #1A237E; border-radius: 15px; background: white; overflow: hidden; box-shadow: 5px 5px 0px #FF9800;">
                <img src="${imagen}" style="width: 100%; height: 180px; object-fit: cover; border-bottom: 2px solid #1A237E;">
                
                <div style="padding: 15px;">
                  <small style="color: #FF9800; font-weight: bold; text-transform: uppercase;">${n.source.name}</small>
                  <h2 style="color: #1A237E; margin: 10px 0; font-size: 1.2rem; font-weight: 800;">${n.title}</h2>
                  <p style="color: #444; font-size: 0.9rem; line-height: 1.4;">${n.description || 'Sin descripción disponible.'}</p>
                  
                  <a href="${n.url}" target="_blank" style="display: inline-block; margin-top: 15px; color: #D32F2F; font-weight: bold; text-decoration: none; border: 2px solid #D32F2F; padding: 8px 15px; border-radius: 8px;">
                    LEER MÁS
                  </a>
                </div>
              </div>
            `;
            
            contenedor.innerHTML += tarjeta;
          }
        }
      },
      error: (err) => {
        const contenedor = document.getElementById('contenedor-noticias');
        if (contenedor) contenedor.innerHTML = "<p style='text-align:center;'>Error al cargar noticias. Revisa tu API Key.</p>";
      }
    });
  }
}