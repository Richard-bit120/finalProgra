# Mesa de Examen — PROG II

## Backend

### 1. Crear la base de datos

En PostgreSQL o en MySQL (el comando es el mismo):

```sql
CREATE DATABASE mesa_examen;
```

### 2. Instalar y configurar

```bash
cd backend
npm install
cp .env.example .env
```

Completar el `.env` según la base de datos que uses:

| Variable      | PostgreSQL (por defecto) | MySQL         |
|---------------|--------------------------|---------------|
| `DB_TYPE`     | `postgres`               | `mysql`       |
| `DB_PORT`     | `5432`                   | `3306`        |
| `DB_USER`     | `postgres`               | `root`        |
| `DB_PASSWORD` | tu contraseña            | tu contraseña |

También cambiar `JWT_SECRET` por un texto largo cualquiera.

### 3. Correr

```bash
npm run dev            # http://localhost:3000/api
```

Al levantar, si no existe, se crea el usuario admin: `admin@admin.com` / `admin`.

## Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev            # http://localhost:5173
```

---

# Consigna — CRUD de Calificaciones

**Tiempo: 45 minutos.**

Agregar al proyecto un módulo de **calificaciones**, que registre las notas de un alumno en una materia y calcule su condición final.

## Regla de negocio

Escribir la función `calcularCondicion(nota1, nota2, nota3)`, que devuelve `{ promedio, condicion }`:

- `promedio`: promedio de las 3 notas, redondeado a 2 decimales.
- `condicion`:
  - **Promocionado**: promedio mayor o igual a 8 y ninguna nota menor a 6.
  - **Regular**: promedio mayor o igual a 6 (y no promociona).
  - **Libre**: promedio menor a 6.

Valores de ejemplo para probar:

| Notas      | Promedio | Condición    |
|------------|----------|--------------|
| 8, 7, 9    | 8        | Promocionado |
| 10, 10, 5  | 8.33     | Regular      |
| 6, 7, 5    | 6        | Regular      |
| 6, 6, 5    | 5.67     | Libre        |
| 2, 4, 3    | 3        | Libre        |

## Backend

**Entidad `Calificacion`:**

| Campo     | Tipo   |
|-----------|--------|
| `id`      | number |
| `alumno`  | string |
| `materia` | string |
| `nota1`   | number |
| `nota2`   | number |
| `nota3`   | number |

**Endpoints (`/api/calificaciones`):**

| Método | Ruta   | Acceso          |
|--------|--------|-----------------|
| GET    | `/`    | autenticado     |
| GET    | `/:id` | autenticado     |
| POST   | `/`    | admin o docente |
| PUT    | `/:id` | admin o docente |
| DELETE | `/:id` | admin o docente |

- Cada calificación que devuelve la API incluye `promedio` y `condicion`.
- Si el `id` no existe, responder `404`.

**Validación** (POST y PUT): validar los datos con un middleware, respondiendo `400` si algún dato no es válido:

- `alumno` y `materia`: obligatorios, texto de al menos 3 caracteres.
- `nota1`, `nota2` y `nota3`: obligatorias, números entre 1 y 10.

## Frontend

- Pantalla `/calificaciones`, accesible solo con sesión iniciada.
- Listado con alumno, materia, notas, promedio y condición.
- Formulario para crear y editar calificaciones, que muestre los errores de validación.
- Opción para eliminar una calificación.
- La condición se muestra en verde (Promocionado), amarillo (Regular) o rojo (Libre).

## Se evalúa

- [ ] CRUD completo funcionando de punta a punta.
- [ ] `calcularCondicion` correcta.
- [ ] Backend: estructura modular con routes, controllers, services y repositories.
- [ ] Backend: validación de datos mediante middleware.
- [ ] Frontend: uso de `useState`, `useEffect` y un custom hook.
- [ ] Frontend: componentización y ruteo.
