import { z } from 'zod';
import { TASK_STATUSES } from '../constants/taskStatus.js';

const emptyToNull = (value: unknown) => {
  if (value === '' || value === undefined) {
    return null;
  }

  return value;
};

export const taskSchema = z.object({
  title: z.string().trim().min(1, 'El titulo es obligatorio').max(160),
  description: z.preprocess(emptyToNull, z.string().trim().max(2000).nullable()),
  status: z.enum(TASK_STATUSES).default('pendiente'),
  dueDate: z.preprocess(emptyToNull, z.string().datetime({ offset: true }).nullable()),
  categoryId: z.preprocess(emptyToNull, z.string().uuid().nullable())
});
