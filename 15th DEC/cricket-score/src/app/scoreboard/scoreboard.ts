import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Score } from '../score';

@Component({
  selector: 'app-scoreboard',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './scoreboard.html',
  styleUrl: './scoreboard.css',
})
export class Scoreboard {
  private scoreService = inject(Score);
  score$ = this.scoreService.score$;

  addRuns(runs: number): void {
    this.scoreService.addRuns(runs);
  }

  resetScore(): void {
    this.scoreService.resetScore();
  }
}