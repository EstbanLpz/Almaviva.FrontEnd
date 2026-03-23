import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5023/api/Empleados';

  constructor(private http: HttpClient) {}

  login(usuario: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, { usuario, password })
      .pipe(tap(res => {
        if (res.token) localStorage.setItem('token', res.token);
      }));
  }

  getToken() { return localStorage.getItem('token'); }
  logout() { localStorage.removeItem('token'); }
  isLoggedIn() { return !!this.getToken(); }
}