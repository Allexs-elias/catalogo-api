import { Component, OnInit, inject, signal, computed, DestroyRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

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
    this.route.queryParamMap.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(params => {
      const numero = Number(params.get('pagina') || 1);

      this.pagina.set(
        Number.isInteger(numero) && numero > 0 ? numero : 1
      );

      this.cargarPersonajes();
    });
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

    const nuevaPagina = this.pagina() + cambio;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { pagina: nuevaPagina },
      queryParamsHandling: 'merge'
    });
  }
}