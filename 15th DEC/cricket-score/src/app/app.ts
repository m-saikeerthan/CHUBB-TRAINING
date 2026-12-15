import { Component } from '@angular/core';
import { Scoreboard } from './scoreboard/scoreboard';
import { Subscriber } from './subscriber/subscriber';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Scoreboard, Subscriber],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}