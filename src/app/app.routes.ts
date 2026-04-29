import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

    //pARA proteger rutas se usa el canActivate con un guard, que es una clase que implementa la interfaz CanActivate, 
    //y que tiene un metodo canActivate que devuelve un booleano o un observable de booleano,
    //si el metodo canActivate devuelve true, la ruta se puede activar, si devuelve false, la ruta no se puede activar y se redirige a otra ruta, como por ejemplo, el login
    //el guard se puede usar para proteger rutas que solo pueden acceder usuarios logueados, o usuarios con un rol específico, etc.
    //para usar el guard, primero tengo que crear la clase del guard, luego implementarla en el canActivate de la ruta que quiero proteger, y luego implementar la lógica de validación en el metodo canActivate del guard, como por ejemplo, verificar si el token de autenticación es válido, si el usuario tiene el rol necesario para acceder a la ruta, etc.
    //path vacio para ir al login
    { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    
    { path: 'login', loadComponent: () => import('./pages/auth/login/login').then(m => m.Login) },
    
    { 
        path: 'dashboard', 
            loadComponent: () => import(
                './pages/dashboard/dashboard'
            ).then(m => m.Dashboard), canActivate: [authGuard],
    },

    {
        path: 'listaCategorias',
            loadComponent: () => import(
                './pages/categorias/lista-categoria/lista-categoria'
            ).then(m => m.ListaCategoria),
    },

    {
        path: 'listaClientes',
            loadComponent: () => import(
                './pages/clientes/lista-clientes/lista-clientes'
            ).then(m => m.ListaClientes),
    },

    {
        path: 'formCliente',
            loadComponent: () => import(
                './pages/clientes/form-cliente/form-cliente'
            ).then(m => m.FormCliente),
    },

    {
        path: 'listaUsers',
            loadComponent: () => import(
                './pages/usuarios/lista-usuarios/lista-usuarios'
            ).then(m => m.ListaUsuarios),
    },

    //cuando solo tenga LocalHost:4200 
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
    },

    //cuando tenga una ruta que no existe, por ejemplo LocalHost:4200/abc, me redirige al login
    {
        path: '**',
        redirectTo: 'login',
    },


];


//comando para generar el guard de autenticación: ng generate guard guards/auth enter y luego eligo --implements CanActivate, 
//el guards esd la carpeta donde quiero guardar el guard, el auth es el nombre del guard, y el 
//--implements CanActivate es para decirle que quiero implementar la interfaz CanActivate 
//en la clase del guard, para poder usarlo en el canActivate de las rutas que quiero proteger.