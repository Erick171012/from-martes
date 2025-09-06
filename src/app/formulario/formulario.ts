import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe, CommonModule } from '@angular/common'; // 👈

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, JsonPipe, CommonModule], // 👈 aquí añadimos CommonModule
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  enviado = false;
  usuario = { nombre: '', email: '', password: '' };

  onSubmit() { 
    this.enviado = true; 
  }
}




