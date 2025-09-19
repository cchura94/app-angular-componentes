import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nosotros } from "./nosotros/nosotros";
import { Servicios } from "./servicios/servicios";
import { Inicio } from "./inicio/inicio";
import { Blog } from "./blog/blog";
import { Contactos } from "./contactos/contactos";
import { Galeria } from "./galeria/galeria";
import { Menu } from "./menu/menu";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nosotros, Servicios, Inicio, Blog, Contactos, Galeria, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app3-componentes');
}
