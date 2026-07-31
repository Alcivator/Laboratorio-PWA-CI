import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PrestamosService {

  private http = inject(HttpClient);

  private api = 'http://localhost:3000/api/prestamos';

  obtenerPrestamos() {
    return this.http.get(this.api);
  }

  registrarPrestamo(datos: any) {
    return this.http.post(this.api, datos);
  }

  eliminarPrestamo(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

}