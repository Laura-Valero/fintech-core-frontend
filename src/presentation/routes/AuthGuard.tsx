import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

//Función AuthGuard: Función de react que valida si un usuario está autenticado o no

export const AuthGuard: React.FC = () => {
  const { status, isAuthenticated } = useAuth(); //Hooks

  // Restauración de sesión en progreso: retener vista para evitar destellos de contenido privado
  if (status === 'loading') { //cargando info 
    return <LoadingSpinner message="Verificando sesión..." />; //muestre un spinner
  }

  if (!isAuthenticated) {   //Si no está autenticado devuelve a login
    return <Navigate to="/login" replace />; //Si ya inició sesión navega hacia la página que yo quiero ir
  }

  return <Outlet />;
};
