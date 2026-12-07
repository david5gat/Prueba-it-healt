export interface UsuarioInterface {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

/** Fields the "add user" form collects. */
export interface NuevoUsuario {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
}
