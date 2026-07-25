import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EquiposService } from '../../services/equipos';

@Component({
  selector: 'app-nuevo-equipo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './nuevo-equipo.html',
  styleUrl: './nuevo-equipo.css'
})
export class NuevoEquipo {

  private servicio = inject(EquiposService);

  equipo = {
    nombre: '',
    categoria: '',
    laboratorio: '',
    estado: '',
    responsable: ''
  };

  guardar() {
    this.servicio.registrarEquipo(this.equipo).subscribe({
      next: () => {
        alert('Equipo registrado');

        location.reload();
      },
      error: (err) => console.error(err)
    });
  }

}