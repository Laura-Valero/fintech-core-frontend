import { useState, useCallback } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { AuthSession, AuthStatus } from '../../domain/entities/AuthSession';
import { User } from '../../domain/entities/User';
import { LoginParams, RegisterParams } from '../../domain/repositories/AuthRepository';
import { ApiError } from '../../domain/errors/ApiError';

export interface UseAuthResult {
  status: AuthStatus;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: ApiError | null;
  login: (credentials: LoginParams) => Promise<AuthSession>;
  register: (params: RegisterParams) => Promise<User>;
  logout: () => void;
  clearError: () => void;
}

//Hook: Todas las funcionalidas u operaciones que se quieren delegar a una clase o un método para que haga la gestión de algo dentro de react
     //Operaciones que se deben realizar para construir ese documento HTML, la interfaz gráfica
//React: Solo elementos visuales (Solo muestra documentos HTML)
//Solo para la capa presentación



export const useAuth = (): UseAuthResult => {
  const { status, session, login: contextLogin, register: contextRegister, logout: contextLogout } = useAuthContext();
  //contextLogin: Elemento dentro del contexto donde nosotros tenemos el método que vamos utilizar a llamar al momento de hacer un login (Para el registro y el log out)
  const [error, setError] = useState<ApiError | null>(null); //elemento para que se encargue de la gestión de la autenticación 
  //Si ocurre un error, para poder asignarle el valor de atributo error, se utiliza set Error (inicializo error con el valor null)
  const [isOperationLoading, setIsOperationLoading] = useState<boolean>(false);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  //Hook
  const login = useCallback( //Método login
    async (credentials: LoginParams): Promise<AuthSession> => {
      setIsOperationLoading(true);
      setError(null);
      try {
        const result = await contextLogin(credentials); //Función asíncrona
        setIsOperationLoading(false); //Cuando termine de ejecutarse la oeración ya no está en login 
        return result; //el resultado es este
      } catch (err: unknown) { //Si al hacer la petición de login devuelve un error
        setIsOperationLoading(false); //Ya no está en espera
        const normalized = //Mensaje de error a devolver
          err instanceof ApiError
            ? err
            : new ApiError(
                err instanceof Error ? err.message : 'Error al iniciar sesión',
                400,
                'INVALID_CREDENTIALS'
              );
        setError(normalized); //Asigno el error al contecto
        throw normalized; //Lanza la excepción
      }
    },
    [contextLogin]
  );

  const register = useCallback( //Método register
    async (params: RegisterParams): Promise<User> => {
      setIsOperationLoading(true);
      setError(null);
      try {
        const user = await contextRegister(params);
        setIsOperationLoading(false);
        return user;
      } catch (err: unknown) {
        setIsOperationLoading(false);
        const normalized =
          err instanceof ApiError
            ? err
            : new ApiError(
                err instanceof Error ? err.message : 'Error al registrar usuario',
                400,
                'REGISTER_ERROR'
              );
        setError(normalized);
        throw normalized;
      }
    },
    [contextRegister]
  );

  const logout = useCallback(() => { //Método logOut
    setError(null);
    contextLogout();
  }, [contextLogout]);

  return {
    status,
    session,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading' || isOperationLoading,
    error,
    login,
    register,
    logout,
    clearError,
  };
};
