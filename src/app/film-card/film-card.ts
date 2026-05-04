import { Component, inject, Input, input, output } from '@angular/core';
import { FilmService } from '../film-service';
import { Film } from '../film';
import { Router } from '@angular/router';

@Component({
  selector: 'app-film-card',
  imports: [],
  templateUrl: './film-card.html',
  styleUrl: './film-card.css',
})
export class FilmCard {
  service = inject(FilmService);
  onFilmChanged = output<{title: string}>(); 

  @Input({ required: true }) film!: Film;

  onDetailClick(id: number, title: string) {
    this.onFilmChanged.emit({title: title});
    this.router.navigate([`/detail/${id}`]);
  }

  onTogleFavorite = (event: Event, id: number) => {
    event.stopPropagation();
    this.service.togleFavorit(id);
  }

  constructor(private router: Router){

  }
}
