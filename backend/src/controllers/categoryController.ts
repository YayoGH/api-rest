import type { RequestHandler } from 'express';
import { createCategory, deleteCategory, listCategories, updateCategory } from '../services/categoryService.js';

export const getCategories: RequestHandler = async (req, res, next) => {
  try {
    const categories = await listCategories(req.authUser!.userId);
    res.json({ data: categories });
  } catch (error) {
    next(error);
  }
};

export const postCategory: RequestHandler = async (req, res, next) => {
  try {
    const category = await createCategory(req.authUser!.userId, req.body.name);
    res.status(201).json({ data: category });
  } catch (error) {
    next(error);
  }
};

export const putCategory: RequestHandler = async (req, res, next) => {
  try {
    const category = await updateCategory(req.authUser!.userId, String(req.params.id), req.body.name);
    res.json({ data: category });
  } catch (error) {
    next(error);
  }
};

export const removeCategory: RequestHandler = async (req, res, next) => {
  try {
    await deleteCategory(req.authUser!.userId, String(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
