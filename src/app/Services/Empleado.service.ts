import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Empleado } from '../Models/Empleado.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmpleadoService {
  private apiUrl = 'http://localhost:5023/api/Empleados';

  constructor(private http: HttpClient) {}

  // 1. LISTAR 
  getEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  // 2. OBTENER 
  getEmpleadoById(id: number): Observable<Empleado> {
    return this.http.get<Empleado>(`${this.apiUrl}/${id}`);
  }

  // 3. CREAR
  createEmpleado(emp: Empleado): Observable<Empleado> {
    return this.http.post<Empleado>(this.apiUrl, emp);
  }

  // 4. ACTUALIZAR 
  updateEmpleado(id: number, emp: Empleado): Observable<Empleado> {
    return this.http.put<Empleado>(`${this.apiUrl}/${id}`, emp);
  }

  // 5. ELIMINAR
  deleteEmpleado(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}