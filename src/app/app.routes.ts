import { Routes } from '@angular/router';
import { LoginComponent } from './Components/Login/Login.component';
import { EmpleadosComponent } from './Components/Empleados/Empleados.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'empleados', component: EmpleadosComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: '**', redirectTo: 'login' } 
];