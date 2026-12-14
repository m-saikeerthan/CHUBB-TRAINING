import { Component } from '@angular/core';
import { Grades } from './grades/grades';
import { Products } from './products/products';
import { Days } from './days/days';
import { Cities } from './cities/cities';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Grades, Products, Days, Cities],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}