import bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';
import { HttpError } from '../../utils/HttpError';
import { User } from '../users/user.entity';
import { userRepository } from '../users/user.repository';

const SALT_ROUNDS = 10;

const signToken = (user: User) =>
  jwt.sign({ id: user.id, email: user.email, role: user.role }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn as SignOptions['expiresIn'],
  });

export const authService = {
  register: async (data: { nombre: string; apellido: string; email: string; password: string }) => {
    if (await userRepository.findByEmail(data.email)) {
      throw new HttpError(409, 'El email ya está registrado');
    }
    const hashed = await bcrypt.hash(data.password, SALT_ROUNDS);
    const { password, ...user } = await userRepository.create({ ...data, password: hashed });
    return user;
  },

  login: async (email: string, password: string) => {
    const user = await userRepository.findByEmailWithPassword(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new HttpError(401, 'Credenciales inválidas');
    }
    return { token: signToken(user) };
  },
};
