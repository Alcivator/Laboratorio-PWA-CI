import { Component } from '@angular/core';

import { ListaEquipos } from './components/lista-equipos/lista-equipos';
import { NuevoEquipo } from './components/nuevo-equipo/nuevo-equipo';
import { BuscarEquipo } from './components/buscar-equipo/buscar-equipo';

@Component({
  selector: 'app-root',
  imports: [
    ListaEquipos,
    NuevoEquipo,
    BuscarEquipo
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}