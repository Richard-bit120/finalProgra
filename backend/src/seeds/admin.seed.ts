import bcrypt from 'bcrypt';
import { UserRole } from '../modules/users/user.entity';
import { userRepository } from '../modules/users/user.repository';

const ADMIN = {
  nombre: 'Admin',
  apellido: 'Sistema',
  email: 'admin@admin.com',
  password: 'admin',
};

export const seedAdmin = async () => {
  if (await userRepository.findByEmail(ADMIN.email)) return;

  await userRepository.create({
    ...ADMIN,
    password: await bcrypt.hash(ADMIN.password, 10),
    role: UserRole.ADMIN,
  });
  console.log(`👤 Admin creado: ${ADMIN.email} / ${ADMIN.password}`);
};
