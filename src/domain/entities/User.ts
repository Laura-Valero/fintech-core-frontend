//password no se tiene en la pantalla, por eso acá no se tiene esa info, solo se usa en el registro

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}
