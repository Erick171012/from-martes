import { Component } from '@angular/core';
import { Formulario } from './formulario/formulario';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Formulario],            // 👈 ahora el root conoce <app-formulario>
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}

