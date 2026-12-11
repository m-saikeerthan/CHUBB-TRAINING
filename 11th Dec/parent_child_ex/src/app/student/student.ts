import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  // model() creates two-way bindable inputs/outputs
  Mathemetics = model<number>(80);
  Science = model<number>(80);
  English = model<number>(80);

  increaseMaths() {
    if (this.Mathemetics() < 96) {
      this.Mathemetics.update((val) => val + 1);
    }  
  }

  DecreaseMaths() {
    if (this.Mathemetics() > 0) {
      this.Mathemetics.update((val) => val - 1);
    }
  }

  increaseScience() {
    if (this.Science() < 100) {
      this.Science.update((val) => val + 1);
    }
  }

  DecreaseScience() {
    if (this.Science() > 0) {
      this.Science.update((val) => val - 1);
    }
  }

  increaseEnglish() {
    if (this.English() < 100) {
      this.English.update((val) => val + 1);
    }
  }

  DecreaseEnglish() {
    if (this.English() > 0) {
      this.English.update((val) => val - 1);
    }
  }

  resetMarks() {
    this.Mathemetics.set(80);
    this.Science.set(80);
    this.English.set(80);
  }
}