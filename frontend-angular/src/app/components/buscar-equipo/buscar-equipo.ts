import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EquiposService } from '../../services/equipos';

@Component({
  selector: 'app-buscar-equipo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar-equipo.html',
  styleUrl: './buscar-equipo.css'
})
export class BuscarEquipo {

  private servicio = inject(EquiposService);

  codigo = 0;

  equipo: any = null;

  buscar() {
    this.servicio.obtenerEquipo(this.codigo).subscribe({
      next: (data) => {
        this.equipo = data;
      },
      error: () => {
        alert('Equipo no encontrado');
        this.equipo = null;
      }
    });
  }
}