import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EquiposService {

  private http = inject(HttpClient);

  private api = 'http://localhost:3000/equipos';

  obtenerEquipos(): Observable<any> {
    return this.http.get(this.api);
  }

  obtenerEquipo(codigo: number): Observable<any> {
    return this.http.get(`${this.api}/${codigo}`);
  }

  registrarEquipo(equipo: any): Observable<any> {
    return this.http.post(this.api, equipo);
  }

  actualizarEstado(codigo: number, estado: string): Observable<any> {
    return this.http.put(`${this.api}/${codigo}`, { estado });
  }
}