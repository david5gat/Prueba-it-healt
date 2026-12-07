import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { UsuarioService } from './usuario';

describe('UsuarioService', () => {
  let service: UsuarioService;
  let http: HttpTestingController;
  const url = 'https://jsonplaceholder.typicode.com/users';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UsuarioService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads users with a GET request', () => {
    let total = 0;
    service.getUsuarios().subscribe((lista) => (total = lista.length));

    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1 }, { id: 2 }]);

    expect(total).toBe(2);
  });

  it('maps the form fields into the API shape on POST', () => {
    service
      .crearUsuario({
        name: 'Ana Gómez',
        email: 'ana@example.com',
        phone: '3001234567',
        street: 'Calle 10',
        city: 'Bogotá',
      })
      .subscribe();

    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body.username).toBe('ana');
    expect(req.request.body.address.city).toBe('Bogotá');
    req.flush({ ...req.request.body, id: 11 });
  });
});
