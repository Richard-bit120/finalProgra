import { NextFunction, Request, Response } from 'express';
import { AnyObjectSchema, ValidationError } from 'yup';
import { HttpError } from '../utils/HttpError';

export const validate =
  (schema: AnyObjectSchema) => async (req: Request, _res: Response, next: NextFunction) => {
    try {
      req.body = await schema.validate(req.body ?? {}, { abortEarly: false, stripUnknown: true });
      next();
    } catch (error) {
      if (error instanceof ValidationError) throw new HttpError(400, error.errors.join(', '));
      throw error;
    }
  };
