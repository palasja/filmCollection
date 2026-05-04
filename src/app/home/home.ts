import { Component, inject, output } from '@angular/core';
import { Film } from '../film';
import { FilmService } from '../film-service';

import { Autofocus } from '../autofocus';
import { FilmCard } from "../film-card/film-card";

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
    this.service.breadcrumbs.update(arr => [...arr, eventData.title]);
    console.log(this.service.breadcrumbs());
  }
  constructor(){
    this.filmList = this.service.getAllFilms();
console.log(this.service.breadcrumbs());
    this.service.breadcrumbs.set(['Home'])
  }


}
