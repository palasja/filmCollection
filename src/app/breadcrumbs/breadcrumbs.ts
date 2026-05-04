import { AfterContentInit, Component, effect, inject } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import { routes } from '../app.routes';
import { FilmService } from '../film-service';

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
