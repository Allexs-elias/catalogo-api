import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista implements OnInit {

  private api = inject(ApiService);

  personajes = signal<Personaje[]>([]);
  cargando = signal(true);
  error = signal('');

  pagina = signal(1);
  siguiente = signal<string | null>(null);
  anterior = signal<string | null>(null);

  busqueda = signal('');

  personajesFiltrados = computed(() =>
    this.personajes().filter(p =>
      p.name.toLowerCase().includes(
        this.busqueda().toLowerCase().trim()
      )
    )
  );

  ngOnInit(): void {
    this.cargarPersonajes();
  }

  cargarPersonajes(): void {
    this.cargando.set(true);
    this.error.set('');

    this.api.getAll(this.pagina()).subscribe({
      next: respuesta => {
        this.personajes.set(respuesta.results);
        this.siguiente.set(respuesta.info.next);
        this.anterior.set(respuesta.info.prev);
        this.cargando.set(false);
      },
      error: err => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }

  cambiarPagina(cambio: number): void {
    if (cambio === 1 && !this.siguiente()) return;
    if (cambio === -1 && !this.anterior()) return;

    this.pagina.update(p => p + cambio);
    this.cargarPersonajes();
  }
}