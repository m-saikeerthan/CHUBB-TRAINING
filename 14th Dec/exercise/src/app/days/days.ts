import { Component } from '@angular/core';

@Component({
  selector: 'app-days',
  standalone: true,
  imports: [],
  templateUrl: './days.html',
  styleUrl: './days.css'
})
export class Days {
  day: number = 1;
  dayNumbers = [1, 2, 3, 4, 5, 6, 7];

  setDay(selectedDay: number) {
    this.day = selectedDay;
  }
}