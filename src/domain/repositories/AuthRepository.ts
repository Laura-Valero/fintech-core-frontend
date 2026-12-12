//Repositorios son las acciones que se pueden hacre sobre la lógica de negocio

import { User } from '../entities/User';
import { AuthSession } from '../entities/AuthSession';

export interface RegisterParams { //Parámetros de register
  name: string;
  email: string;
  password: string;
}

export interface LoginParams { //Parámetros de log in
  email: string;
  password: string;
}

export interface AuthRepository {
  register(params: RegisterParams): Promise<User>; //Devuelve un usuario
  login(params: LoginParams): Promise<AuthSession>; //Deuelve una sesión de autenticación
}
