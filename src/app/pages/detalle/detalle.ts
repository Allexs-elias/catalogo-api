import { Component, input, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-detalle',
  imports: [],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle implements OnInit {

  id = input.required<string>();

  private api = inject(ApiService);
  private router = inject(Router);

  personaje: Personaje | null = null;
  cargando = true;
  error = '';

  ngOnInit() {
    this.api.getById(+this.id()).subscribe({
      next: (data) => {
        this.personaje = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = err.status === 404
          ? 'No se encontró el personaje.'
          : 'No se pudo obtener la información.';
        this.cargando = false;
      }
    });
  }

  volver() {
    this.router.navigate(['/catalogo']);
  }
}