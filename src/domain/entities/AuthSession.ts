import { User } from './User';

//Entidad para el manejo de la sesión

export interface AuthSession {
  token: string;
  user: User;
}

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous' | 'error';
