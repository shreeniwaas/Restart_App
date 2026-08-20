import { Router } from 'express';
import { z } from 'zod';
import { UserController } from '../controllers/user.controller.js';
import { UserService } from '../services/user.service.js';
import { UserRepository } from '../repositories/user.repository.js';
import { validateRequest } from '../middlewares/validate.middleware.js';

const createUserSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address format'),
    name: z.string().min(2, 'Name must be at least 2 characters'),
    role: z.enum(['admin', 'user']).optional(),
  }),
});

export function createFastUserRouter(): Router {
  const router = Router();
  
  // Wire Layered Architecture
  const userRepo = new UserRepository();
  const userService = new UserService(userRepo);
  const userController = new UserController(userService);

  router.get('/', userController.listUsers);
  router.get('/:id', userController.getUser);
  router.post('/', validateRequest(createUserSchema), userController.createUser);

  return router;
}
