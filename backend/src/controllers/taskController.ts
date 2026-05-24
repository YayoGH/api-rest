import type { RequestHandler } from 'express';
import { createTask, deleteTask, listTasks, updateTask } from '../services/taskService.js';

export const getTasks: RequestHandler = async (req, res, next) => {
  try {
    const tasks = await listTasks(req.authUser!.userId);
    res.json({ data: tasks });
  } catch (error) {
    next(error);
  }
};

export const postTask: RequestHandler = async (req, res, next) => {
  try {
    const task = await createTask(req.authUser!.userId, req.body);
    res.status(201).json({ data: task });
  } catch (error) {
    next(error);
  }
};

export const putTask: RequestHandler = async (req, res, next) => {
  try {
    const task = await updateTask(req.authUser!.userId, String(req.params.id), req.body);
    res.json({ data: task });
  } catch (error) {
    next(error);
  }
};

export const removeTask: RequestHandler = async (req, res, next) => {
  try {
    await deleteTask(req.authUser!.userId, String(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
