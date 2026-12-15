import { Component, Input, OnDestroy, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { Score } from '../score';

@Component({
  selector: 'app-subscriber',
  standalone: true,
  templateUrl: './subscriber.html',
  styleUrl: './subscriber.css',
})
export class Subscriber implements OnDestroy {
  @Input() label = 'Subscriber';

  private scoreService = inject(Score);
  private subscription?: Subscription;

  currentScore: number | null = null;
  isSubscribed = false;

  toggleSubscription(): void {
    if (this.isSubscribed) {
      this.subscription?.unsubscribe();
      this.isSubscribed = false;
      this.currentScore = null;
    } else {
      this.isSubscribed = true;
      this.subscription = this.scoreService.score$.subscribe((score) => {
        this.currentScore = score;
      });
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}