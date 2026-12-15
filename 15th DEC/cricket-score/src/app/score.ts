import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Score {
  private scoreSubject = new BehaviorSubject<number>(0);

  score$: Observable<number> = this.scoreSubject.asObservable();

  addRuns(runs: number): void {
    const currentScore = this.scoreSubject.value;
    this.scoreSubject.next(currentScore + runs);
  }

  resetScore(): void {
    this.scoreSubject.next(0);
  }
}