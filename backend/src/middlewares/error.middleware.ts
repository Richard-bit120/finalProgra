import { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/HttpError';

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Error interno del servidor' });
};
