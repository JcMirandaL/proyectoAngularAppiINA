import { Routes } from '@angular/router';

export const routes: Routes = [

    //path vacio para ir al login
    { path: '', loadComponent: () => import('./pages/auth/login/login').then(m => m.Login) },
    { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    { path: 'login', loadComponent: () => import('./pages/auth/login/login').then(m => m.Login) },
];
