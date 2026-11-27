import {
  Component,
  HostListener,
  signal
} from '@angular/core';

import { Header } from './componentes/header/header';

import { Personajes } from './componentes/personajes/personajes';

import { Footer } from './componentes/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Personajes,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  conectado = signal(navigator.onLine);

  @HostListener('window:online')
  conexionDisponible(): void {

    this.conectado.set(true);

  }

  @HostListener('window:offline')
  conexionPerdida(): void {

    this.conectado.set(false);

  }

}