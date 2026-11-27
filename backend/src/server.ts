import 'reflect-metadata';
import app from './app';
import { AppDataSource } from './config/data-source';
import { env } from './config/env';
import { seedAdmin } from './seeds/admin.seed';

const bootstrap = async () => {
  try {
    await AppDataSource.initialize();
    console.log('📦 Base de datos conectada');
    await seedAdmin();
    app.listen(env.port, () => console.log(`🚀 Servidor en http://localhost:${env.port}`));
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

bootstrap();
