import { Component, input } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tarjeta',
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {
  personaje = input.required<Personaje>();
}