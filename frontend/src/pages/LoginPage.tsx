import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Field } from '../components/ui/Field';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/';

  return (
    <AuthLayout
      title="Tu tablero de tareas, sin humo"
      subtitle="Inicia sesion para administrar tareas y categorias contra tu API REST propia."
    >
      <form
        className="form-grid"
        onSubmit={async (event) => {
          event.preventDefault();
          setError(null);
          setIsSubmitting(true);

          try {
            await login(form);
            navigate(redirectTo, { replace: true });
          } catch (submitError) {
            setError(submitError instanceof Error ? submitError.message : 'No se pudo iniciar sesion');
          } finally {
            setIsSubmitting(false);
          }
        }}
      >
        <Card as="section" className="form-card">
          <Field
            label="Email"
            inputProps={{
              type: 'email',
              value: form.email,
              onChange: (event) => setForm((current) => ({ ...current, email: event.target.value })),
              placeholder: 'vos@empresa.com',
              required: true,
              autoComplete: 'email'
            }}
          />

          <Field
            label="Contrasena"
            inputProps={{
              type: 'password',
              value: form.password,
              onChange: (event) => setForm((current) => ({ ...current, password: event.target.value })),
              placeholder: 'Minimo 8 caracteres',
              required: true,
              autoComplete: 'current-password'
            }}
          />

          {error ? <p className="feedback feedback--error">{error}</p> : null}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Ingresando...' : 'Ingresar'}
          </Button>

          <p className="helper-text">
            No tenes cuenta? <Link to="/register">Registrate</Link>
          </p>
        </Card>
      </form>
    </AuthLayout>
  );
}
