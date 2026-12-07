import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { NuevoUsuario, UsuarioInterface } from '../interfaces/usuarioInterface';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://jsonplaceholder.typicode.com/users';

  getUsuarios(): Observable<UsuarioInterface[]> {
    return this.http.get<UsuarioInterface[]>(this.url);
  }

  /**
   * JSONPlaceholder accepts the POST and echoes it back with a new id,
   * but does not persist it. The caller adds the returned user to its own list.
   */
  crearUsuario(nuevo: NuevoUsuario): Observable<UsuarioInterface> {
    const body: Omit<UsuarioInterface, 'id'> = {
      name: nuevo.name,
      username: nuevo.email.split('@')[0],
      email: nuevo.email,
      phone: nuevo.phone,
      website: '',
      address: {
        street: nuevo.street,
        suite: '',
        city: nuevo.city,
        zipcode: '',
        geo: { lat: '', lng: '' },
      },
      company: { name: '', catchPhrase: '', bs: '' },
    };
    return this.http.post<UsuarioInterface>(this.url, body);
  }
}
