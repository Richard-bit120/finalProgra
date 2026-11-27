import { AppDataSource } from '../../config/data-source';
import { User } from './user.entity';

const repo = () => AppDataSource.getRepository(User);

export const userRepository = {
  findAll: () => repo().find(),

  findById: (id: number) => repo().findOneBy({ id }),

  findByEmail: (email: string) => repo().findOneBy({ email }),

  findByEmailWithPassword: (email: string) =>
    repo().createQueryBuilder('user').addSelect('user.password').where('user.email = :email', { email }).getOne(),

  create: (data: Partial<User>) => repo().save(repo().create(data)),
};
