import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filmTimePipe',
})
export class FilmTimePipePipe implements PipeTransform {
  transform(minutes: number | undefined): string {
    if(!minutes) return 'unknown';
    const hours = Math.floor(minutes / 60);
    const min = minutes % 60;
    return `${hours > 0 ? `${hours}h` : ''} ${min > 0 ? `${min}min` : ''}`;
  }
}
