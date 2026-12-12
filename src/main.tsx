import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppRouter } from '@/presentation/routes/AppRouter';
import '@/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render( //Busque dentro del HTML una etiqueta o elemento que tenga el ID root, busca el elemento <div id="root"></div> dentro del código
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);
//AppRouter: Elemento que está dentro de la capa presentación, 
