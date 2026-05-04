import { Component, inject, Input, output } from '@angular/core';
import { FilmService } from '../../services/film-service';
import { Film } from '../../intrerfaces/film';
import { Router } from '@angular/router';

@Component({
  selector: 'app-film-card',
  imports: [],
  templateUrl: './film-card.html',
  styleUrl: './film-card.css',
})
export class FilmCard {
  service = inject(FilmService);
  private router = inject(Router);
  outFilmChanged = output<{title: string}>(); 

  @Input({ required: true }) film!: Film;

  onDetailClick(id: number, title: string) {
    this.outFilmChanged.emit({title: title});
    this.router.navigate([`/detail/${id}`]);
  }

  onTogleFavorite = (event: Event, id: number) => {
    event.stopPropagation();
    this.service.togleFavorit(id);
  }
}
