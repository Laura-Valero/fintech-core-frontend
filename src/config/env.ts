export const ENV = {
  VITE_API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
} as const;

//Se encarga de cargar la variable de ambiente que está dentr del archivo env
//import carga os datos que están dentro de los archivos .env
