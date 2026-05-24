import { useState } from 'react';
import type { Category } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { EmptyState } from './ui/EmptyState';

interface CategoryManagerProps {
  categories: Category[];
  onCreate: (name: string) => Promise<void>;
  onUpdate: (id: string, name: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function CategoryManager({ categories, onCreate, onUpdate, onDelete }: CategoryManagerProps) {
  const [newName, setNewName] = useState('');
  const [editing, setEditing] = useState<{ id: string; name: string } | null>(null);

  return (
    <Card as="section">
      <div className="card-header">
        <div>
          <h2>Categorias</h2>
          <p>Ordena tus tareas sin mezclar contexto personal y laboral.</p>
        </div>
      </div>

      <form
        className="inline-form"
        onSubmit={async (event) => {
          event.preventDefault();
          if (!newName.trim()) return;
          await onCreate(newName.trim());
          setNewName('');
        }}
      >
        <input value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="Nueva categoria" />
        <Button type="submit">Agregar</Button>
      </form>

      <div className="stack-list">
        {categories.length === 0 ? <EmptyState title="Aun no hay categorias." description="Crea una categoria para clasificar tareas personales, laborales o de estudio." /> : null}

        {categories.map((category) => (
          <div key={category.id} className="list-row">
            {editing?.id === category.id ? (
              <form
                className="inline-form inline-form--grow"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (!editing.name.trim()) return;
                  await onUpdate(category.id, editing.name.trim());
                  setEditing(null);
                }}
              >
                <input
                  value={editing.name}
                  onChange={(event) => setEditing({ id: category.id, name: event.target.value })}
                />
                <Button type="submit">Guardar</Button>
              </form>
            ) : (
              <strong>{category.name}</strong>
            )}

            <div className="actions-row actions-row--compact">
              <Button type="button" variant="secondary" onClick={() => setEditing({ id: category.id, name: category.name })}>
                Editar
              </Button>
              <Button type="button" variant="danger" onClick={() => onDelete(category.id)}>
                Eliminar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
