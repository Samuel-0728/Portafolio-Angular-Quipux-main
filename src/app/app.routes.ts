import { Routes } from '@angular/router';
import { LandingPage } from './components/landing-page/landing-page';
import { AboutMe } from './components/about-me/about-me';
import { NotFound } from './components/not-found/not-found';
import { PokemonTable } from './components/pokemon-table/pokemon-table';
import { Works } from './components/works/works';


export const routes: Routes = [
    {
        path: '',
        component: LandingPage
    },
    {
        path: 'about-me',
        component: AboutMe
    },
    {
        path: 'pokemon-table',
        component: PokemonTable
    },
    {
        path: 'works',
        component: Works
    },
    {
        path: '**',
        component: NotFound
    },
];
