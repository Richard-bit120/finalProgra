import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from './env';
import { User } from '../modules/users/user.entity';

export const AppDataSource = new DataSource({
  type: env.db.type,
  host: env.db.host,
  port: env.db.port,
  username: env.db.user,
  password: env.db.password,
  database: env.db.name,
  entities: [User],
  synchronize: true,
  logging: false,
});
