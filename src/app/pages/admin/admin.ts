import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

  nombre = '';
  descripcion = '';
  hayCambios = false;
  mensaje = '';

  guardar() {
    this.hayCambios = false;
    this.mensaje = 'Cambios guardados correctamente.';
  }
}