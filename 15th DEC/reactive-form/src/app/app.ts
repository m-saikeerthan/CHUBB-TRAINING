import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { Exrecise } from './exrecise/exrecise';

@Component({
  imports: [RouterOutlet, RxjsDemo, Exrecise],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  protected readonly title = signal('reactive-form');
}
