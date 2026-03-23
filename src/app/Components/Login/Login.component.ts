import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="login-container d-flex align-items-center justify-content-center">
      <div class="card shadow-lg border-0 round-lg" style="width: 100%; max-width: 420px;">
        
        <div class="card-header bg-primary text-white text-center py-4 border-0">
          <i class="bi bi-buildings-fill fs-1"></i>
          <h2 class="mt-2 fw-bold text-uppercase">Almaviva</h2>
          <p class="mb-0 text-white-50">Portal de Empleados</p>
        </div>

        <div class="card-body p-5">
          <form (ngSubmit)="onLogin()">
            <div class="mb-3">
              <label class="form-label fw-semibold text-secondary">Usuario</label>
              <div class="input-group">
                <span class="input-group-text bg-light text-primary border-end-0">
                  <i class="bi bi-person-fill"></i>
                </span>
                <input [(ngModel)]="usuario" name="usuario" 
                       class="form-control form-control-lg border-start-0 ps-1" 
                       type="text" placeholder="Ej: admin" required>
              </div>
            </div>

            <div class="mb-4">
              <label class="form-label fw-semibold text-secondary">Contraseña</label>
              <div class="input-group">
                <span class="input-group-text bg-light text-primary border-end-0">
                  <i class="bi bi-lock-fill"></i>
                </span>
                <input [(ngModel)]="password" name="password" 
                       class="form-control form-control-lg border-start-0 ps-1" 
                       type="password" placeholder="••••••••" required>
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-lg w-100 shadow-sm fw-bold">
              <i class="bi bi-box-arrow-in-right me-2"></i>Ingresar
            </button>
          </form>
        </div>
        
        <div class="card-footer bg-light text-center py-3 text-muted border-0">
          &copy; 2026 Almaviva S.A.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
    }
    .round-lg {
      border-radius: 1rem;
    }
    .card-header {
      border-top-left-radius: 1rem;
      border-top-right-radius: 1rem;
    }
    .input-group-text {
      border-color: #dee2e6;
    }
    .form-control:focus {
      box-shadow: none;
      border-color: var(--primary-color);
    }
  `]
})
export class LoginComponent {
  usuario = 'admin';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.auth.login(this.usuario, this.password).subscribe({
      next: () => this.router.navigate(['/empleados']),
      error: () => alert('Credenciales incorrectas')
    });
  }
}