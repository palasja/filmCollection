import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Details } from './components/details/details';
import { About } from './components/about/about';

export const routes: Routes = [
    {
        path: '',
        title: 'Home',
        component: Home,
    },
    {
        path: 'detail/:id',
        title: 'Film Detail',
        component: Details
    },
    {
        path: 'about',
        title: 'About',
        component: About,
    },
    {
        path: '**',
        redirectTo: ''
    }

];
