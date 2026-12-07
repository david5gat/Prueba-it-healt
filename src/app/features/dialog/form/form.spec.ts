import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { Form } from './form';

describe('Form', () => {
  let fixture: ComponentFixture<Form>;
  let component: Form;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Form],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(Form);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('starts empty and invalid', () => {
    expect(component.formUsuario.invalid).toBeTrue();
    expect(component.formUsuario.getRawValue().name).toBe('');
  });

  it('does not send anything while the form is invalid', () => {
    component.guardar();
    http.expectNone('https://jsonplaceholder.typicode.com/users');
    expect(component.invalido('email')).toBeTrue();
  });

  it('rejects a malformed email', () => {
    component.formUsuario.controls.email.setValue('not-an-email');
    expect(component.formUsuario.controls.email.invalid).toBeTrue();
  });

  it('posts a valid user and emits it', () => {
    let emitido = 0;
    component.creado.subscribe((u) => (emitido = u.id));
    component.visible.set(true);
    component.formUsuario.setValue({
      name: 'Ana Gómez',
      email: 'ana@example.com',
      phone: '3001234567',
      street: 'Calle 10',
      city: 'Bogotá',
    });

    component.guardar();
    http.expectOne('https://jsonplaceholder.typicode.com/users').flush({ id: 11 });

    expect(emitido).toBe(11);
    expect(component.visible()).toBeFalse();
  });
});
