import { Component, inject } from '@angular/core';
import { Film } from '../../intrerfaces/film';
import { FilmService } from '../../services/film-service';
import { FilmCard } from "../film-card/film-card";
import { Autofocus } from '../../directives/autofocus/autofocus';

@Component({
  selector: 'app-home',
  imports: [Autofocus, FilmCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  service = inject(FilmService);
  filmList: Film[] | undefined;

  filterList = (str:string) => {
    if(!str || str.length === 0){
      this.filmList = this.service.getAllFilms();
    } else {
      this.service.seachString.set(str.toLowerCase());
      this.filmList = this.service.filtredFilms();
    }
  }

  breadcumbsChange = (eventData: { title: string}) => {
    this.service.breadcrumbs.update(arr =>  [...arr, eventData.title ]);
  }
  constructor(){
    this.filmList = this.service.getAllFilms();

    this.service.breadcrumbs.set(['Home'])
  }


}
