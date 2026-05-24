import { useEffect, useState } from 'react';
import type { Category, Task, TaskPayload, TaskStatus } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Field } from './ui/Field';

interface TaskFormProps {
  categories: Category[];
  initialTask?: Task | null;
  onSubmit: (payload: TaskPayload) => Promise<void>;
  onCancelEdit?: () => void;
}

const INITIAL_STATE: TaskPayload = {
  title: '',
  description: null,
  status: 'pendiente',
  dueDate: null,
  categoryId: null
};

function toDateTimeLocal(value: string | null) {
  if (!value) {
    return '';
  }

  return new Date(value).toISOString().slice(0, 16);
}

export function TaskForm({ categories, initialTask, onSubmit, onCancelEdit }: TaskFormProps) {
  const [form, setForm] = useState<TaskPayload>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!initialTask) {
      setForm(INITIAL_STATE);
      return;
    }

    setForm({
      title: initialTask.title,
      description: initialTask.description,
      status: initialTask.status,
      dueDate: initialTask.dueDate,
      categoryId: initialTask.categoryId
    });
  }, [initialTask]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await onSubmit(form);
      if (!initialTask) {
        setForm(INITIAL_STATE);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card as="form" className="form-grid" onSubmit={handleSubmit}>
      <div className="card-header">
        <div>
          <h2>{initialTask ? 'Editar tarea' : 'Nueva tarea'}</h2>
          <p>Defini titulo, estado y categoria para mantener el tablero prolijo.</p>
        </div>
      </div>

      <Field
        label="Titulo"
        inputProps={{
          value: form.title,
          onChange: (event) => setForm((current) => ({ ...current, title: event.target.value })),
          placeholder: 'Ej: Preparar retrospectiva',
          required: true
        }}
      />

      <Field
        label="Descripcion"
        textarea
        inputProps={{
          rows: 4,
          value: form.description ?? '',
          onChange: (event) =>
            setForm((current) => ({ ...current, description: event.target.value.trim() ? event.target.value : null })),
          placeholder: 'Notas, contexto o proximos pasos'
        }}
      />

      <div className="grid-two-columns">
        <Field
          label="Estado"
          select
          inputProps={{
            value: form.status,
            onChange: (event) => setForm((current) => ({ ...current, status: event.target.value as TaskStatus }))
          }}
        >
          <option value="pendiente">Pendiente</option>
          <option value="en proceso">En proceso</option>
          <option value="completada">Completada</option>
        </Field>

        <Field
          label="Categoria"
          select
          inputProps={{
            value: form.categoryId ?? '',
            onChange: (event) => setForm((current) => ({ ...current, categoryId: event.target.value || null }))
          }}
        >
          <option value="">Sin categoria</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Field>
      </div>

      <Field
        label="Vencimiento"
        inputProps={{
          type: 'datetime-local',
          value: toDateTimeLocal(form.dueDate),
          onChange: (event) =>
            setForm((current) => ({
              ...current,
              dueDate: event.target.value ? new Date(event.target.value).toISOString() : null
            }))
        }}
      />

      <div className="actions-row">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : initialTask ? 'Actualizar tarea' : 'Crear tarea'}
        </Button>
        {initialTask && onCancelEdit ? (
          <Button type="button" variant="secondary" onClick={onCancelEdit}>
            Cancelar
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
