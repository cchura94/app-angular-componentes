import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Blog } from './blog/blog';
import { Servicios } from './servicios/servicios';
import { Galeria } from './galeria/galeria';
import { Nosotros } from './nosotros/nosotros';
import { Contactos } from './contactos/contactos';

export const routes: Routes = [
    {
        path: '',
        component: Inicio
    },
    {
        path: 'blog',
        component: Blog
    },
    {
        path: 'servicios',
        component: Servicios
    },
    {
        path: 'galeria',
        component: Galeria
    },
    {
        path: 'nosotros',
        component: Nosotros
    },
    {
        path: 'contactos',
        component: Contactos
    }
];
