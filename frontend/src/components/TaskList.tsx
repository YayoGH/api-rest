import type { Task } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { EmptyState } from './ui/EmptyState';
import { StatusBadge } from './ui/StatusBadge';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => Promise<void>;
}

function formatDate(value: string | null) {
  if (!value) return 'Sin fecha';

  return new Intl.DateTimeFormat('es-AR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));
}

export function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  return (
    <Card as="section">
      <div className="card-header">
        <div>
          <h2>Tareas</h2>
          <p>CRUD base listo para listar, actualizar y limpiar pendientes.</p>
        </div>
      </div>

      <div className="stack-list">
        {tasks.length === 0 ? <EmptyState title="Todavia no cargaste tareas." description="Crea la primera desde el formulario y el dashboard se actualiza contra la API REST." /> : null}

        {tasks.map((task) => (
          <article key={task.id} className="task-item">
            <div className="task-item__content">
              <div className="task-item__meta">
                <StatusBadge status={task.status} />
                <span>{task.categoryName ?? 'Sin categoria'}</span>
              </div>
              <h3>{task.title}</h3>
              <p>{task.description ?? 'Sin descripcion'}</p>
              <small>Vence: {formatDate(task.dueDate)}</small>
            </div>

            <div className="actions-row actions-row--compact">
              <Button type="button" variant="secondary" onClick={() => onEdit(task)}>
                Editar
              </Button>
              <Button type="button" variant="danger" onClick={() => onDelete(task.id)}>
                Eliminar
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Card>
  );
}
