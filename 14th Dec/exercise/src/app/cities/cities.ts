import { Component } from '@angular/core';

@Component({
  selector: 'app-cities',
  standalone: true,
  imports: [],
  templateUrl: './cities.html',
  styleUrl: './cities.css'
})
export class Cities {
  cities: string[] = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
  showCities: boolean = true;

  deleteCity(index: number) {
    this.cities.splice(index, 1);
  }

  clearAll() {
    this.cities = [];
  }

  toggleVisibility() {
    this.showCities = !this.showCities;
  }
}