import { Component, inject } from '@angular/core';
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
  // pathArr: string[] = this.service.breadcrumbs();
  pathArr: string[] = [];
  constructor(){
    this.pathArr = this.service.breadcrumbs();
  }
}
