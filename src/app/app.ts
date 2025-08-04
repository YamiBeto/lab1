import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HelloWord } from './hello-word/hello-word';
import { Perfil } from './perfil/perfil';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HelloWord, Perfil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lab1');
}
