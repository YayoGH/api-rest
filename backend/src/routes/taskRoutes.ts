import { Router } from 'express';
import { getTasks, postTask, putTask, removeTask } from '../controllers/taskController.js';
import { authenticate } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { idParamSchema } from '../validators/common.js';
import { taskSchema } from '../validators/taskValidators.js';

export const taskRouter = Router();

taskRouter.use(authenticate);
taskRouter.get('/', getTasks);
taskRouter.post('/', validate(taskSchema), postTask);
taskRouter.put('/:id', validate(idParamSchema, 'params'), validate(taskSchema), putTask);
taskRouter.delete('/:id', validate(idParamSchema, 'params'), removeTask);
