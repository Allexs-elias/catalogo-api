import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  auth = inject(AuthService);
  private router = inject(Router);

  async cerrarSesion() {
    const salir = await this.router.navigate(['/inicio']);

    if (salir) {
      this.auth.logout();
    }
  }
}