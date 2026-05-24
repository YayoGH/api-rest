import { Router } from 'express';
import { getCategories, postCategory, putCategory, removeCategory } from '../controllers/categoryController.js';
import { authenticate } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { idParamSchema } from '../validators/common.js';
import { categorySchema } from '../validators/categoryValidators.js';

export const categoryRouter = Router();

categoryRouter.use(authenticate);
categoryRouter.get('/', getCategories);
categoryRouter.post('/', validate(categorySchema), postCategory);
categoryRouter.put('/:id', validate(idParamSchema, 'params'), validate(categorySchema), putCategory);
categoryRouter.delete('/:id', validate(idParamSchema, 'params'), removeCategory);
