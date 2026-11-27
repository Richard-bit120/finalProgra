import { object, string } from 'yup';

export const loginSchema = object({
  email: string().trim().required('El email es obligatorio').email('El email no es válido'),
  password: string().required('La contraseña es obligatoria'),
});
