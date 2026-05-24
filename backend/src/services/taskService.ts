import { query } from '../db/pool.js';
import { HttpError } from '../utils/httpError.js';
import type { TaskStatus } from '../constants/taskStatus.js';

interface TaskRow {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  status: TaskStatus;
  due_date: string | null;
  created_at: string;
  updated_at: string;
  category_name?: string | null;
}

interface TaskInput {
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
  categoryId: string | null;
}

function mapTask(task: TaskRow) {
  return {
    id: task.id,
    userId: task.user_id,
    categoryId: task.category_id,
    categoryName: task.category_name ?? null,
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.due_date,
    createdAt: task.created_at,
    updatedAt: task.updated_at
  };
}

async function ensureCategoryOwnership(userId: string, categoryId: string | null) {
  if (!categoryId) {
    return;
  }

  const result = await query<{ id: string }>('select id from categories where id = $1 and user_id = $2 limit 1', [categoryId, userId]);

  if (!result.rowCount) {
    throw new HttpError(400, 'La categoria no pertenece al usuario autenticado');
  }
}

export async function listTasks(userId: string) {
  const result = await query<TaskRow>(
    `select t.id, t.user_id, t.category_id, t.title, t.description, t.status, t.due_date, t.created_at, t.updated_at,
            c.name as category_name
     from tasks t
     left join categories c on c.id = t.category_id
     where t.user_id = $1
     order by t.created_at desc`,
    [userId]
  );

  return result.rows.map(mapTask);
}

export async function createTask(userId: string, input: TaskInput) {
  await ensureCategoryOwnership(userId, input.categoryId);

  const result = await query<TaskRow>(
    `insert into tasks (user_id, category_id, title, description, status, due_date)
     values ($1, $2, $3, $4, $5, $6)
     returning id, user_id, category_id, title, description, status, due_date, created_at, updated_at`,
    [userId, input.categoryId, input.title, input.description, input.status, input.dueDate]
  );

  return mapTask(result.rows[0]);
}

export async function updateTask(userId: string, id: string, input: TaskInput) {
  await ensureCategoryOwnership(userId, input.categoryId);

  const result = await query<TaskRow>(
    `update tasks
     set category_id = $3,
         title = $4,
         description = $5,
         status = $6,
         due_date = $7,
         updated_at = now()
     where id = $1 and user_id = $2
     returning id, user_id, category_id, title, description, status, due_date, created_at, updated_at`,
    [id, userId, input.categoryId, input.title, input.description, input.status, input.dueDate]
  );

  const task = result.rows[0];

  if (!task) {
    throw new HttpError(404, 'Tarea no encontrada');
  }

  return mapTask(task);
}

export async function deleteTask(userId: string, id: string) {
  const result = await query<TaskRow>('delete from tasks where id = $1 and user_id = $2 returning id', [id, userId]);

  if (!result.rows[0]) {
    throw new HttpError(404, 'Tarea no encontrada');
  }
}
