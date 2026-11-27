import 'dotenv/config';

const required = (key: string): string => {
  const value = process.env[key];
  if (value === undefined) throw new Error(`Falta la variable de entorno ${key}`);
  return value;
};

const dbType = process.env.DB_TYPE ?? 'postgres';
if (dbType !== 'mysql' && dbType !== 'postgres') {
  throw new Error("DB_TYPE debe ser 'mysql' o 'postgres'");
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173,http://localhost:5174').split(',').map((o) => o.trim()),
  db: {
    type: dbType as 'mysql' | 'postgres',
    host: required('DB_HOST'),
    port: Number(process.env.DB_PORT ?? (dbType === 'mysql' ? 3306 : 5432)),
    user: required('DB_USER'),
    password: process.env.DB_PASSWORD ?? '',
    name: required('DB_NAME'),
  },
  jwt: {
    secret: required('JWT_SECRET'),
    expiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
  },
};
