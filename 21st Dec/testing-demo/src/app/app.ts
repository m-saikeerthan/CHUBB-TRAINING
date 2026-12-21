import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';
import { Temperature } from './temperature/temperature';

@Component({
  imports: [RouterOutlet,Counter,Temperature],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('testing-demo');
}
