import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { RespuestaPersonajes } from '../modelos/personaje';

@Injectable({
  providedIn: 'root'
})
export class DragonballService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dragonball-api.com/api/characters';

  obtenerPersonajes(
    pagina: number = 1
  ): Observable<RespuestaPersonajes> {

    return this.http.get<RespuestaPersonajes>(
      this.apiUrl,
      {
        params: {
          page: pagina,
          limit: 12
        }
      }
    );

  }
}