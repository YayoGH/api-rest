import { query } from '../db/pool.js';
import { HttpError } from '../utils/httpError.js';

interface CategoryRow {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

function mapCategory(category: CategoryRow) {
  return {
    id: category.id,
    userId: category.user_id,
    name: category.name,
    createdAt: category.created_at,
    updatedAt: category.updated_at
  };
}

export async function listCategories(userId: string) {
  const result = await query<CategoryRow>(
    `select id, user_id, name, created_at, updated_at
     from categories
     where user_id = $1
     order by name asc`,
    [userId]
  );

  return result.rows.map(mapCategory);
}

export async function createCategory(userId: string, name: string) {
  const result = await query<CategoryRow>(
    `insert into categories (user_id, name)
     values ($1, $2)
     returning id, user_id, name, created_at, updated_at`,
    [userId, name]
  );

  return mapCategory(result.rows[0]);
}

export async function updateCategory(userId: string, id: string, name: string) {
  const result = await query<CategoryRow>(
    `update categories
     set name = $3, updated_at = now()
     where id = $1 and user_id = $2
     returning id, user_id, name, created_at, updated_at`,
    [id, userId, name]
  );

  const category = result.rows[0];

  if (!category) {
    throw new HttpError(404, 'Categoria no encontrada');
  }

  return mapCategory(category);
}

export async function deleteCategory(userId: string, id: string) {
  const result = await query<CategoryRow>(
    `delete from categories
     where id = $1 and user_id = $2
     returning id`,
    [id, userId]
  );

  if (!result.rows[0]) {
    throw new HttpError(404, 'Categoria no encontrada');
  }
}
