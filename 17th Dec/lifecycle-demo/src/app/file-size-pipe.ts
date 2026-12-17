//file size conversion pipe

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fileSize',
})
export class FileSizePipe implements PipeTransform {
  transform(value: number, ...args: unknown[]): string {
    if (!Number.isFinite(value) || value < 0) {
      return '0 Bytes';
    }

    const units = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const unitIndex = Math.min(
      Math.floor(Math.log(value || 1) / Math.log(1024)),
      units.length - 1
    );
    const size = value / Math.pow(1024, unitIndex);

    return `${size.toFixed(2)} ${units[unitIndex]}`;
  }
}
