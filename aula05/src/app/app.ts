import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TagListas } from './component/tag-listas/tag-listas';
// Traz o componente Array (da pasta component/array) para poder usar a tag <app-array> no app.html
import { Array } from './component/array/array';


@Component({
  imports: [RouterOutlet, TagListas, Array],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula05');
}
