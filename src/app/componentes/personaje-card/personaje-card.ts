import { Component, Input } from '@angular/core';
import { Personaje } from '../../modelos/personaje';

@Component({
  selector: 'app-personaje-card',
  standalone: true,
  imports: [],
  templateUrl: './personaje-card.html'
})
export class PersonajeCard {

  @Input({ required: true })
  personaje!: Personaje;

  abrirModal(modal: HTMLDialogElement): void {
    modal.showModal();
  }

  cerrarModal(modal: HTMLDialogElement): void {
    modal.close();
  }

  cerrarFuera(
    evento: MouseEvent,
    modal: HTMLDialogElement
  ): void {

    if (evento.target === modal) {
      modal.close();
    }

  }

}