import {
  Component,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { Personaje } from '../../modelos/personaje';

import { DragonballService } from '../../servicios/dragonball.service';

import { PersonajeCard } from '../personaje-card/personaje-card';

@Component({
  selector: 'app-personajes',
  standalone: true,
  imports: [PersonajeCard],
  templateUrl: './personajes.html'
})
export class Personajes implements OnInit {

  private dragonballService = inject(DragonballService);

  personajes = signal<Personaje[]>([]);

  cargando = signal(true);

  error = signal('');

  paginaActual = signal(1);

  totalPaginas = signal(1);

  ngOnInit(): void {

    this.cargarPersonajes();

  }

  cargarPersonajes(pagina: number = 1): void {

    this.cargando.set(true);

    this.error.set('');

    this.dragonballService.obtenerPersonajes(pagina)
      .subscribe({

        next: (respuesta) => {

          this.personajes.set(respuesta.items);

          this.paginaActual.set(
            respuesta.meta.currentPage
          );

          this.totalPaginas.set(
            respuesta.meta.totalPages
          );

          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.error.set(
            'No se pudieron cargar los personajes.'
          );

          this.cargando.set(false);

        }

      });

  }

  paginaAnterior(): void {

    if (this.paginaActual() > 1) {

      this.cargarPersonajes(
        this.paginaActual() - 1
      );

    }

  }

  paginaSiguiente(): void {

    if (this.paginaActual() < this.totalPaginas()) {

      this.cargarPersonajes(
        this.paginaActual() + 1
      );

    }

  }

}