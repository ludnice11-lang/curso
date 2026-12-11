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

  // função chamada quando clica no botão SignOut (o (click) do avatar.html)
  signOut() {
    console.log("SignOut clicado"); // escreve uma mensagem no console do navegador (F12 > Console)
  }
}
