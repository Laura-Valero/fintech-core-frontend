import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { useNavigate, Link } from 'react-router-dom';
import { LoginSchema } from '../../infrastructure/validation/AuthSchemas';
import { FieldError } from '../../domain/errors/ApiError';

//Interfaz gráfica

export const LoginPage: React.FC = () => {
  const { login } = useAuth(); //useAuth: Funciones dentro de useAuth para llamarlas cuando se necesiten
  const navigate = useNavigate();

  const [email, setEmail] = useState(''); //UseState: Manejar e interactuar con variables locales
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); //Atributo de tipo función
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setGeneralError(null);

    // Validar en el cliente con esquema Zod Espejo (Biblioteca de JSON para validación de datos)
    const validationResult = LoginSchema.safeParse({ email, password });
    if (!validationResult.success) {
      const errorsMap: Record<string, string> = {};
      validationResult.error.errors.forEach((err) => {
        const fieldName = err.path[0];
        if (typeof fieldName === 'string') {
          errorsMap[fieldName] = err.message;
        }
      });
      setFieldErrors(errorsMap);
      return;
    }

    // Bloquear el formulario durante el envío
    setIsSubmitting(true); //Si todo está validado bloquea para que no se puedan mandar más datos en el formulario

    try {
      await login({ email, password }); //Llalmar del hok de autenticacion el metodo login con las credenciales,
      navigate('/dashboard'); //Si sale bien, navega en el dashboard
    } catch (err: unknown) { //Si no esta bien = error
      if (err && typeof err === 'object' && 'errors' in err && Array.isArray((err as { errors?: FieldError[] }).errors)) {
        const errorsMap: Record<string, string> = {};
        (err as { errors: FieldError[] }).errors.forEach((fe) => {
          errorsMap[fe.field] = fe.message;
        });
        setFieldErrors(errorsMap);
      }
      
      const message = err instanceof Error ? err.message : 'Credenciales inválidas. Por favor verifique sus datos.';
      setGeneralError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return ( //Retorna el HTML que se va a mostrar
    /*<div className="page-card">
      <h2>Iniciar Sesión</h2> //Iniciar sesió
      <ErrorAlert error={generalError} /> //Mostrar errores
      <form onSubmit={handleSubmit} noValidate> //CUando presione el botón submit llamo a la función handleSubmit
      input: Cja de texto para recibir el correo electrónico
          Si hay un cambio en esto, va a llamar al hook de set email para cargar la variable local a definir
        input password para la contraseña
            Cambio: FUnción set password 
            submit (envío) que tiene 2 atributos: isLoading = inSumbmit y va a estar deshabilitado cuando esté cargando*/
    <div className="page-card">
      <h2>Iniciar Sesión</h2> 
      <ErrorAlert error={generalError} />
      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Correo Electrónico"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors['email']}
          disabled={isSubmitting}
          required
        />
        <Input
          label="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors['password']}
          disabled={isSubmitting}
          required
        />
        <Button type="submit" isLoading={isSubmitting} disabled={isSubmitting}>
          Ingresar
        </Button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
      </p>
    </div>
  );
};
