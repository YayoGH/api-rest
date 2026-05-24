import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Field } from '../components/ui/Field';
import { useAuth } from '../hooks/useAuth';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <AuthLayout
      title="Arranca con una base prolija"
      subtitle="Crea tu usuario y entra derecho al dashboard para empezar a gestionar tareas."
    >
      <form
        className="form-grid"
        onSubmit={async (event) => {
          event.preventDefault();
          setError(null);
          setIsSubmitting(true);

          try {
            await register(form);
            navigate('/', { replace: true });
          } catch (submitError) {
            setError(submitError instanceof Error ? submitError.message : 'No se pudo registrar el usuario');
          } finally {
            setIsSubmitting(false);
          }
        }}
      >
        <Card as="section" className="form-card">
          <Field
            label="Nombre"
            inputProps={{
              value: form.name,
              onChange: (event) => setForm((current) => ({ ...current, name: event.target.value })),
              placeholder: 'Tu nombre o alias',
              required: true,
              autoComplete: 'name'
            }}
          />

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
              autoComplete: 'new-password'
            }}
          />

          {error ? <p className="feedback feedback--error">{error}</p> : null}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
          </Button>

          <p className="helper-text">
            Ya tenes cuenta? <Link to="/login">Inicia sesion</Link>
          </p>
        </Card>
      </form>
    </AuthLayout>
  );
}
