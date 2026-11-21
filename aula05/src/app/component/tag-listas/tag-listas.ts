import { Component } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-tag-listas',
  styleUrl: './tag-listas.css',
  templateUrl: './tag-listas.html',
})
export class TagListas {
/**Variáveis Globais */
/**string é padrão que fica entre Aspas ou Pelica simples ou duplas */
nomeVariavelString;
nomeVariavelString2: string = 'Ludnice';
/**number */
numeroVariavelNumber: number = 42;
/**boolean */
nomeVariavelBooleanTrue: boolean = true;
nomeVariavelBooleanFalse: boolean = false;


/**minha variavel do tipo array de strings */
nomeArrayStrig: string[] = ['app-list5.html','tag.list.html', 'tag-list.html', 'tag-list.html'];

/**Este é o construtor da classe TagListas  */
constructor() {
  this.nomeVariavelString = 'Olá, mundo!';
  /**console.log é uma função que imprime mensagens no console do navegador */
 console.log("minha variavel sendo impressa no console do navegador: " , this.nomeVariavelString);
 console.log("minha 2º variavel sendo impressa no console do navegador: " , this.nomeVariavelString2);
 console.log("minha 3ºvariavel sendo impressa no console do navegador: " , this.numeroVariavelNumber);
 console.log("minha 4º variavel sendo impressa no console do navegador: " , this.nomeVariavelBooleanTrue);
 console.log("minha 5º variavel sendo impressa no console do navegador: " , this.nomeVariavelBooleanFalse);

}
}

