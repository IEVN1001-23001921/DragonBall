import {
  Component,
  HostListener,
  signal
} from '@angular/core';

interface EventoInstalacion extends Event {

  prompt(): Promise<void>;

  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;

}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html'
})
export class Header {

  eventoInstalacion: EventoInstalacion | null = null;

  instalado = signal(
    window.matchMedia('(display-mode: standalone)').matches
  );

  mensajeInstalacion = signal('');

  @HostListener('window:beforeinstallprompt', ['$event'])
  prepararInstalacion(evento: Event): void {

    evento.preventDefault();

    this.eventoInstalacion =
      evento as EventoInstalacion;

  }

  async instalarPWA(): Promise<void> {

    if (this.instalado()) {

      this.mensajeInstalacion.set(
        '¡Dragon Ball ya está instalada en tu dispositivo!'
      );

      return;

    }

    if (this.eventoInstalacion) {

      await this.eventoInstalacion.prompt();

      const resultado =
        await this.eventoInstalacion.userChoice;

      if (resultado.outcome === 'accepted') {

        this.mensajeInstalacion.set(
          '¡Instalación aceptada correctamente!'
        );

      } else {

        this.mensajeInstalacion.set(
          'La instalación fue cancelada.'
        );

      }

      this.eventoInstalacion = null;

    } else {

      this.mensajeInstalacion.set(
        'Si todavía no tienes la aplicación instalada, busca la opción de instalación en el menú de tu navegador.'
      );

    }

  }

  @HostListener('window:appinstalled')
  aplicacionInstalada(): void {

    this.instalado.set(true);

    this.eventoInstalacion = null;

    this.mensajeInstalacion.set(
      '¡Dragon Ball se instaló correctamente!'
    );

  }

  cerrarMensaje(): void {

    this.mensajeInstalacion.set('');

  }

}