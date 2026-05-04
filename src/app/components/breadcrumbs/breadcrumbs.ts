import { Component, effect, inject } from '@angular/core';
import { RouterLink} from '@angular/router';
import { FilmService } from '../../services/film-service';


@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css',
})
export class Breadcrumbs {
  service = inject(FilmService);
  pathArr: string []= [];
  constructor() {
    effect(() => {
     this.pathArr = this.service.breadcrumbs();
    });
  }
}
