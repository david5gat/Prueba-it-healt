import { Component, inject, model, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import Swal from 'sweetalert2';
import { NuevoUsuario, UsuarioInterface } from '../../../interfaces/usuarioInterface';
import { UsuarioService } from '../../../services/usuario';

@Component({
  selector: 'app-form',
  imports: [DialogModule, ButtonModule, InputTextModule, MessageModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form {
  private readonly fb = inject(FormBuilder);
  private readonly usuarioServ = inject(UsuarioService);

  /** Two-way bound dialog visibility: <app-form [(visible)]="..."> */
  readonly visible = model(false);
  /** Emits the user returned by the API after a successful save. */
  readonly creado = output<UsuarioInterface>();

  readonly guardando = signal(false);

  readonly formUsuario = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    street: ['', Validators.required],
    city: ['', Validators.required],
  });

  invalido(campo: keyof NuevoUsuario): boolean {
    const c = this.formUsuario.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  cerrar(): void {
    this.formUsuario.reset();
    this.visible.set(false);
  }

  guardar(): void {
    if (this.formUsuario.invalid) {
      this.formUsuario.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    this.usuarioServ.crearUsuario(this.formUsuario.getRawValue()).subscribe({
      next: (usuario) => {
        this.guardando.set(false);
        this.creado.emit(usuario);
        this.cerrar();
        Swal.fire({ icon: 'success', title: 'User created', timer: 1800, showConfirmButton: false });
      },
      error: () => {
        this.guardando.set(false);
        Swal.fire({ icon: 'error', title: 'Could not save the user', text: 'Please try again.' });
      },
    });
  }
}
