const TOKEN_KEY = 'fintech_auth_token';

/**
 * Como se guarda info en la memoria local para manejar la sesión
 * TokenStorage: Encapsulamiento de la persistencia de tokens de autenticación en cliente. Guarda en el sistema de si estoy auenticado o no y la info de esto
 * 
 * DECISIÓN DIDÁCTICA:
 * Se utiliza `localStorage` únicamente como decisión didáctica en esta versión sin SSR o Server-Side Sessions.
 * 
 * ALTERNATIVA RECOMENDADA EN PRODUCCIÓN (HttpOnly Cookies):
 * Leyendo, asignando y borrando datos de las cookies
 * En un entorno real de producción, el backend debe emitir tokens de autenticación en cookies HTTP con los atributos:
 *   Set-Cookie: token=...; HttpOnly; Secure; SameSite=Strict; Path=/
 * Esto previene ataques de Cross-Site Scripting (XSS) y evita la manipulación o filtrado del token desde JavaScript en el cliente.
 * LocalStorage es porque se necesitan guardar datos de forma permanente (Ejemplo: Personalización del usuario como el fondo de la aplicación, color, etc.)
 * LocalStorage se guarda es por navegador, si se cambia se pierde la info
 * 
 * SI se quiere cambiar: 
 * export class TokenStorage {
  static getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY); //se cambia por sessionStorage
    } catch {
      return null;
    }

    SessionStorage solo es válido durante la sesión en el navegador, si se cierra la ventana, se pierde la info de la cookie o del JW token
  Sesision es lo que puede ir cambiando entre un momento y otro */

export class TokenStorage {
  static getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  }

  static setToken(token: string): void {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      // Ignorar errores de almacenamiento (ej. modo privado restringido)
    }
  }

  static removeToken(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignorar errores
    }
  }
}
