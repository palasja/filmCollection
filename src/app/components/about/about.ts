import { Component, inject } from '@angular/core';
import { FilmService } from '../../services/film-service';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  service = inject(FilmService);

  constructor(){
    this.service.breadcrumbs.set(['About']);
    console.log(this.service.breadcrumbs());
  }
}
