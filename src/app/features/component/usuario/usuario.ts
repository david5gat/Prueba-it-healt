import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { UsuarioInterface } from '../../../interfaces/usuarioInterface';
import { UsuarioService } from '../../../services/usuario';
import { Form } from '../../dialog/form/form';

/** Case-insensitive match on name, email, city or exact id. */
export function filtrarUsuarios(usuarios: UsuarioInterface[], termino: string): UsuarioInterface[] {
  const t = termino.trim().toLowerCase();
  if (!t) return usuarios;
  return usuarios.filter(
    (u) =>
      String(u.id) === t ||
      u.name.toLowerCase().includes(t) ||
      u.email.toLowerCase().includes(t) ||
      u.address.city.toLowerCase().includes(t),
  );
}

@Component({
  selector: 'app-usuario',
  imports: [
    FormsModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MessageModule,
    ProgressSpinnerModule,
    TableModule,
    Form,
  ],
  templateUrl: './usuario.html',
  styleUrl: './usuario.scss',
})
export class Usuario implements OnInit {
  private readonly usuarioServ = inject(UsuarioService);
  private readonly enNavegador = isPlatformBrowser(inject(PLATFORM_ID));

  readonly usuarios = signal<UsuarioInterface[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly busqueda = signal('');
  readonly dialogVisible = signal(false);

  readonly usuariosFiltrados = computed(() => filtrarUsuarios(this.usuarios(), this.busqueda()));

  ngOnInit(): void {
    // Skip the API call while prerendering at build time; the browser loads fresh data.
    if (this.enNavegador) this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.usuarioServ.getUsuarios().subscribe({
      next: (lista) => {
        this.usuarios.set(lista);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Could not load users. Check your connection and try again.');
        this.cargando.set(false);
      },
    });
  }

  agregarUsuario(nuevo: UsuarioInterface): void {
    // JSONPlaceholder always returns id 11, so assign a unique one locally.
    const siguienteId = Math.max(0, ...this.usuarios().map((u) => u.id)) + 1;
    this.usuarios.update((lista) => [{ ...nuevo, id: siguienteId }, ...lista]);
  }

  eliminarUsuario(id: number): void {
    this.usuarios.update((lista) => lista.filter((u) => u.id !== id));
  }
}
