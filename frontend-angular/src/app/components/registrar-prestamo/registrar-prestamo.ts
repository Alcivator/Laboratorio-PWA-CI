import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { PrestamosService } from '../../services/prestamos';

@Component({
  selector: 'app-registrar-prestamo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-prestamo.html',
  styleUrl: './registrar-prestamo.css'
})
export class RegistrarPrestamo {

  private servicio = inject(PrestamosService);

  @Input() equipo: any;

  estudiante = '';

  identificacion = '';

  correo = '';

  fecha = '';

  observaciones = '';

  registrar() {

  const datos = {

    equipo_id: this.equipo.id,

    estudiante: this.estudiante,

    identificacion: this.identificacion,

    correo: this.correo,

    fecha_devolucion_estimada: this.fecha,

    observaciones: this.observaciones

  };

  this.servicio.registrarPrestamo(datos).subscribe({

    next: (respuesta) => {

      alert("Préstamo registrado correctamente");

      console.log(respuesta);

       this.estudiante = '';

      this.identificacion = '';

      this.correo = '';

      this.fecha = '';

      this.observaciones = '';

    },

    error: (error) => {

      console.error(error);

      alert("No fue posible registrar el préstamo");

    }

  });

}

}