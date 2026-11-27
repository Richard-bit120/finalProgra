import { Request, Response } from 'express';
import { HttpError } from '../../utils/HttpError';
import { authService } from './auth.service';

export const authController = {
  register: async (req: Request, res: Response) => {
    const { nombre, apellido, email, password } = req.body ?? {};
    if (!nombre || !apellido || !email || !password) {
      throw new HttpError(400, 'nombre, apellido, email y password son obligatorios');
    }
    const user = await authService.register({ nombre, apellido, email, password });
    res.status(201).json(user);
  },

  login: async (req: Request, res: Response) => {
    const { email, password } = req.body;
    res.json(await authService.login(email, password));
  },
};
