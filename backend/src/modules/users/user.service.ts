import { HttpError } from '../../utils/HttpError';
import { userRepository } from './user.repository';

export const userService = {
  getAll: () => userRepository.findAll(),

  getById: async (id: number) => {
    const user = await userRepository.findById(id);
    if (!user) throw new HttpError(404, 'Usuario no encontrado');
    return user;
  },
};
