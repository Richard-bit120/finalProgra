import { Router } from 'express';
import { validate } from '../../middlewares/validate.middleware';
import { authController } from './auth.controller';
import { loginSchema } from './auth.schema';

const router = Router();

router.post('/register', authController.register);
router.post('/login', validate(loginSchema), authController.login);

export default router;
