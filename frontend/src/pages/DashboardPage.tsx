import { useEffect, useMemo, useState } from 'react';
import { CategoryManager } from '../components/CategoryManager';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import { ApiError } from '../services/api';
import * as categoryService from '../services/categoryService';
import * as taskService from '../services/taskService';
import type { Category, Task, TaskPayload } from '../types';

export function DashboardPage() {
  const { token, user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      completed: tasks.filter((task) => task.status === 'completada').length,
      inProgress: tasks.filter((task) => task.status === 'en proceso').length
    }),
    [tasks]
  );

  useEffect(() => {
    if (!token) return;

    const loadDashboard = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const [tasksResponse, categoriesResponse] = await Promise.all([
          taskService.getTasks(token),
          categoryService.getCategories(token)
        ]);

        setTasks(tasksResponse.data);
        setCategories(categoriesResponse.data);
      } catch (loadError) {
        if (loadError instanceof ApiError && loadError.status === 401) {
          logout();
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'No se pudo cargar el dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    void loadDashboard();
  }, [logout, token]);

  if (!token || !user) {
    return null;
  }

  const runSecureAction = async (action: () => Promise<void>) => {
    try {
      setError(null);
      await action();
    } catch (actionError) {
      if (actionError instanceof ApiError && actionError.status === 401) {
        logout();
        return;
      }

      setError(actionError instanceof Error ? actionError.message : 'No se pudo completar la accion');
    }
  };

  const refreshTasks = async () => {
    const response = await taskService.getTasks(token);
    setTasks(response.data);
  };

  const refreshCategories = async () => {
    const response = await categoryService.getCategories(token);
    setCategories(response.data);
  };

  const handleTaskSubmit = async (payload: TaskPayload) => {
    await runSecureAction(async () => {
      if (editingTask) {
        await taskService.updateTask(token, editingTask.id, payload);
        setFeedback('Tarea actualizada correctamente.');
        setEditingTask(null);
      } else {
        await taskService.createTask(token, payload);
        setFeedback('Tarea creada correctamente.');
      }

      await refreshTasks();
    });
  };

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Panel privado</p>
          <h1>Hola, {user.name}</h1>
          <p>Este dashboard consume unicamente tu API REST autenticada para listar y gestionar tareas.</p>
        </div>

        <div className="actions-row">
          <div className="stat-card">
            <strong>{stats.total}</strong>
            <span>Total</span>
          </div>
          <div className="stat-card">
            <strong>{stats.inProgress}</strong>
            <span>En proceso</span>
          </div>
          <div className="stat-card">
            <strong>{stats.completed}</strong>
            <span>Completadas</span>
          </div>
          <Button type="button" variant="secondary" onClick={logout}>
            Cerrar sesion
          </Button>
        </div>
      </header>

      {feedback ? <p className="feedback feedback--success">{feedback}</p> : null}
      {error ? <p className="feedback feedback--error">{error}</p> : null}
      {isLoading ? <p className="feedback">Cargando tareas y categorias...</p> : null}

      <section className="dashboard-grid">
        <TaskForm
          categories={categories}
          initialTask={editingTask}
          onSubmit={handleTaskSubmit}
          onCancelEdit={() => setEditingTask(null)}
        />

        <CategoryManager
          categories={categories}
          onCreate={async (name) =>
            runSecureAction(async () => {
              await categoryService.createCategory(token, name);
              setFeedback('Categoria creada correctamente.');
              await refreshCategories();
            })
          }
          onUpdate={async (id, name) =>
            runSecureAction(async () => {
              await categoryService.updateCategory(token, id, name);
              setFeedback('Categoria actualizada correctamente.');
              await refreshCategories();
            })
          }
          onDelete={async (id) =>
            runSecureAction(async () => {
              await categoryService.deleteCategory(token, id);
              setFeedback('Categoria eliminada correctamente.');
              await refreshCategories();
              await refreshTasks();
            })
          }
        />
      </section>

      <TaskList
        tasks={tasks}
        onEdit={setEditingTask}
        onDelete={async (id) =>
          runSecureAction(async () => {
            await taskService.deleteTask(token, id);
            setFeedback('Tarea eliminada correctamente.');
            await refreshTasks();
          })
        }
      />
    </main>
  );
}
