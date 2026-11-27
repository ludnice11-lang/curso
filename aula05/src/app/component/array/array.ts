import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  /**Var de number */
  numero: number = 40;
  /***Queremos o predio */
  numeros: number[] = [10, 20, 30, 40, 50, 10000000];

/**var de string */
localstring: string = "Olá, eu sou uma string";
/**Queremos o predio de strings */
localstrings: string[] = ["Olá, eu sou uma string", "Outra string", "Mais uma string"];


  constructor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[10]);
    //console.log(this.numeros[5]); não existe, vai dar undefined, não tem no array
    // criamos uma variavel local 'i' e fazemos a comparaçao dela com outro numero e depois o incremento*/
    for (let i = 0; i < this.numeros.length; i++) {
      const element = this.numeros[i];
      console.log( "meu indice, ou meu Andar: ", i, "Meu Predio de numeros: " + element);
    }

    console.log("Agora vamos fazer o mesmo com strings");
    console.log(this.localstrings[3]);

    for (let i = 0; i < this.localstrings.length; i++) {
      const element = this.localstrings[i];
      console.log( "meu indice, ou meu Andar: ", i, "Meu Predio de strings: " + element);
    } 

  }//fim do constructor

}//fim da classe
