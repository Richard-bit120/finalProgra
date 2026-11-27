import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { userController } from './user.controller';
import { UserRole } from './user.entity';

const router = Router();

router.use(authenticate);
router.get('/me', userController.me);
router.get('/', authorize(UserRole.ADMIN, UserRole.DOCENTE), userController.getAll);
router.get('/:id', authorize(UserRole.ADMIN, UserRole.DOCENTE), userController.getById);

export default router;
