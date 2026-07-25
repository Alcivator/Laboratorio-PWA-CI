import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EquiposService } from '../../services/equipos';

@Component({
  selector: 'app-lista-equipos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-equipos.html',
  styleUrl: './lista-equipos.css'
})
export class ListaEquipos implements OnInit {

  equipos = signal<any[]>([]);

  private servicio = inject(EquiposService);

  ngOnInit(): void {
    this.cargarEquipos();
  }

  cargarEquipos(): void {
    this.servicio.obtenerEquipos().subscribe({
      next: (data) => {
        console.log('Respuesta del backend:', data);
        this.equipos.set(data);
      },
      error: (err) => {
        console.error('Error al cargar equipos:', err);
      }
    });
  }
  actualizarEstado(codigo: number) {

  const estado = prompt('Nuevo estado del equipo:');

  if (!estado) return;

  this.servicio.actualizarEstado(codigo, estado).subscribe({
    next: () => {
      alert('Estado actualizado');
      this.cargarEquipos();
    },
    error: (err) => console.error(err)
  });

}
}