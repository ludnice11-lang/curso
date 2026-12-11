import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
})
export class Avatar {
  // variável com o nome que aparece ao lado da imagem
  nome: string = "Ludnice";
}
