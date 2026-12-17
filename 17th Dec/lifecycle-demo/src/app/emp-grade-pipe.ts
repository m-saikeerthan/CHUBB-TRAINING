import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'empGrade',
})
export class EmpGradePipe implements PipeTransform {
  transform(value: number): string {
    if (value >= 90) {
      return 'Excellent';
    }
    else if (value >= 75) {
      return 'Very Good';
    }
    else if (value >= 60) {
      return 'Good';
    }
    else if (value >= 40) {
      return 'Average';
    }
    else if (value >= 0) {
      return 'poor';
    }
    else {
      return 'Invalid score';
    }
  }
}
