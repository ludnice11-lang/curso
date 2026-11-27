import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  numero: number = 40;
  /***Queremos o predio */
  numeros: number[] = [10, 20, 30, 40, 50, 10000000];

  constructor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[10]);
    //console.log(this.numeros[5]); não existe, vai dar undefined, não tem no array
    // criamos uma variavel local 'i' e fazemos a comparaçao dela com outro numero e depois o incremento*/
    for (let i = 0; i < this.numeros.length; i++) {
      const element = this.numeros[i];
      console.log("Meu Predio de numeros: " + element);
    }

  }

}
