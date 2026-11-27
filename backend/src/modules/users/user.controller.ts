import { Request, Response } from 'express';
import { userService } from './user.service';

export const userController = {
  getAll: async (_req: Request, res: Response) => {
    res.json(await userService.getAll());
  },

  getById: async (req: Request, res: Response) => {
    res.json(await userService.getById(Number(req.params.id)));
  },

  me: async (req: Request, res: Response) => {
    res.json(await userService.getById(req.user!.id));
  },
};
