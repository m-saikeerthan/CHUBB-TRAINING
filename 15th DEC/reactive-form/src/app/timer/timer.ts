//Timer Example
import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-timer',
  // Change this line to match the actual HTML filename in src/app/timer/
  templateUrl: './timer.html', 
  styleUrl: './timer.css' // Ensure this matches your actual CSS/SCSS file too
})

export class Timer implements OnDestroy {

  subscription?: Subscription;

  startPoint = signal(15); 
  timer = signal(this.startPoint());

  Subscription?: Subscription;

  updateStartPoint(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = Math.max(1, Number(input.value) || 0);
    
    this.startPoint.set(value);
    this.resetTimer();
  }

  startTimer() {
    this.subscription?.unsubscribe();

    if (this.timer() <= 0) {
      this.timer.set(this.startPoint());
    }

    this.subscription = interval(1000).subscribe(() => {
      if (this.timer() > 0) {
        this.timer.update(t => t - 1);
        console.log('Timer:', this.timer());
      } else {
        this.stopTimer();
      }
    });
  }

  stopTimer() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

  }

  resetTimer() {

    this.stopTimer();

    this.timer.set(this.startPoint()); 
  

  }

  // Home (100 images)      Todays Deals   About Us   Contact Us

  ngOnDestroy() { // Lifecycle hook called when the component is destroyed

    // unload all the 100 images and free up memory
    console.log('Component is being destroyed');

    this.stopTimer();

  }

}