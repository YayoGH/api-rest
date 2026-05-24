export const TASK_STATUSES = ['pendiente', 'en proceso', 'completada'] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];
