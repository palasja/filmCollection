import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Details } from './details/details';
import { About } from './about/about';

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
