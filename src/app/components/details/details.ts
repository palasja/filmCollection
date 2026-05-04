import { Component, inject } from '@angular/core';
import { Film } from '../../intrerfaces/film';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FilmService } from '../../services/film-service';
import { FilmTimePipePipe } from '../../pipes/film-time-pipe-pipe';


@Component({
  selector: 'app-details',
  imports: [RouterLink, FilmTimePipePipe],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  private route = inject(ActivatedRoute);
  service = inject(FilmService);
  film:Film | undefined;
  

  constructor(){
    const filmId = Number(this.route.snapshot.paramMap.get('id'));

    this.film = this.service.getFilmById(filmId);
  }

}
