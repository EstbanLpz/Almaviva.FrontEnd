import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmpleadoService } from '../../Services/Empleado.service';
import { AuthService } from '../../Services/auth.service';
import { Empleado } from '../../Models/Empleado.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados.component.html'
})
export class EmpleadosComponent implements OnInit {
  lista: Empleado[] = [];
  nuevo: Empleado = this.getEmptyEmpleado();
  editando = false;

  constructor(
    private empService: EmpleadoService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { 
    this.cargar(); 
  }

  cargar() {
    this.empService.getEmpleados().subscribe({
      next: (data) => {
        this.lista = [...data];
      this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.status === 401) this.logout();
      }
    });
  }

  guardar() {
    const n = this.nuevo;
    if (!n.Nombre.trim() || !n.Apellido.trim() || !n.Email.trim()) {
      alert("Por favor, completa Nombre, Apellido y Email.");
      return;
    }

    if (this.editando) {
      this.empService.updateEmpleado(n.Id, n).subscribe({
        next: () => {
          this.cargar();
          this.limpiar();
        },
        error: (err) => alert("Error al editar")
      });
    } else {
      this.empService.createEmpleado(n).subscribe({
        next: () => {
          this.cargar();
          this.limpiar();
        },
        error: (err) => alert("Error al crear")
      });
    }
  }

  borrar(id: number) {
    if (confirm('¿Seguro que deseas eliminar/desactivar este empleado?')) {
      this.empService.deleteEmpleado(id).subscribe({
        next: () => {
          this.lista = this.lista.filter(e => e.Id !== id);
          this.cargar(); 
        },
        error: (err) => alert("Error al eliminar")
      });
    }
  }

  prepararEditar(emp: Empleado) {
    this.nuevo = { ...emp }; 
    this.editando = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  limpiar() {
    this.nuevo = this.getEmptyEmpleado();
    this.editando = false;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  private getEmptyEmpleado(): Empleado {
    return { 
      Id: 0, 
      Nombre: '', 
      Apellido: '', 
      Email: '', 
      Cargo: '', 
      FechaIngreso: new Date().toISOString(), 
      Estado: true 
    };
  }
}