import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { UsuarioInterface } from '../../../interfaces/usuarioInterface';
import { Usuario, filtrarUsuarios } from './usuario';

function crear(id: number, name: string, city: string): UsuarioInterface {
  return {
    id,
    name,
    username: name.toLowerCase(),
    email: `${name.toLowerCase()}@mail.com`,
    phone: '123',
    website: '',
    address: { street: '', suite: '', city, zipcode: '', geo: { lat: '', lng: '' } },
    company: { name: '', catchPhrase: '', bs: '' },
  };
}

const usuarios = [crear(1, 'Ana', 'Bogotá'), crear(2, 'Luis', 'Medellín'), crear(12, 'Sara', 'Cali')];

describe('filtrarUsuarios', () => {
  it('returns everything for an empty search', () => {
    expect(filtrarUsuarios(usuarios, '  ').length).toBe(3);
  });

  it('matches name, email and city case-insensitively', () => {
    expect(filtrarUsuarios(usuarios, 'ANA').map((u) => u.id)).toEqual([1]);
    expect(filtrarUsuarios(usuarios, 'luis@').map((u) => u.id)).toEqual([2]);
    expect(filtrarUsuarios(usuarios, 'cali').map((u) => u.id)).toEqual([12]);
  });

  it('matches an exact id, not a partial one', () => {
    expect(filtrarUsuarios(usuarios, '1').map((u) => u.id)).toEqual([1]);
  });

  it('does not modify the original list', () => {
    filtrarUsuarios(usuarios, '1');
    expect(usuarios.map((u) => u.id)).toEqual([1, 2, 12]);
  });
});

describe('Usuario component', () => {
  let fixture: ComponentFixture<Usuario>;
  let component: Usuario;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Usuario],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(Usuario);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('loads users on start', () => {
    http.expectOne('https://jsonplaceholder.typicode.com/users').flush(usuarios);
    expect(component.cargando()).toBeFalse();
    expect(component.usuarios().length).toBe(3);
  });

  it('shows an error message when the request fails', () => {
    http
      .expectOne('https://jsonplaceholder.typicode.com/users')
      .flush('fail', { status: 500, statusText: 'Server Error' });
    expect(component.error()).toContain('Could not load users');
  });

  it('adds a new user at the top with a unique id', () => {
    http.expectOne('https://jsonplaceholder.typicode.com/users').flush(usuarios);
    component.agregarUsuario(crear(11, 'Nuevo', 'Bogotá'));
    expect(component.usuarios()[0].id).toBe(13);
  });

  it('deletes a user', () => {
    http.expectOne('https://jsonplaceholder.typicode.com/users').flush(usuarios);
    component.eliminarUsuario(2);
    expect(component.usuarios().map((u) => u.id)).toEqual([1, 12]);
  });
});
