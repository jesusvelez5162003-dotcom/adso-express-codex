# Backend Away con Express.js y MySQL

Backend para la pagina de presentacion del videojuego **Away**. Incluye APIs publicas para mostrar informacion del juego, registrar usuarios interesados y APIs de administrador para listar, editar, eliminar usuarios y guardar mensajes.

## Tecnologias

- Node.js
- Express.js
- JavaScript
- MySQL con XAMPP/phpMyAdmin
- Postman para probar APIs

## Instalacion

1. Abre esta carpeta en Visual Studio Code.
2. Instala las dependencias:

```bash
npm install
```

3. En XAMPP, inicia el servicio **MySQL**.
4. Entra a phpMyAdmin: `http://localhost/phpmyadmin`.
5. Importa el archivo [database/schema.sql](database/schema.sql). Este archivo crea la base de datos `away_db`, las tablas y un administrador inicial.
6. Inicia el servidor:

```bash
npm run dev
```

Si no tienes `nodemon`, usa:

```bash
npm start
```

El servidor quedara disponible en:

```text
http://localhost:3000
```

## Configuracion

El archivo `.env` ya viene preparado para XAMPP:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3007
DB_USER=root
DB_PASSWORD=
DB_NAME=away_db
JWT_SECRET=away_local_secret_change_this
JWT_EXPIRES_IN_SECONDS=86400
CORS_ORIGIN=*
```

Si tu MySQL usa otro puerto, cambia `DB_PORT`. En XAMPP normalmente es `3306`, pero en tu caso puede aparecer como `3007`.

Si tu MySQL tiene contrasena, cambia `DB_PASSWORD`.

## Imagenes del juego

Copia tus imagenes dentro de:

```text
public/assets
```

Usa estos nombres exactos:

- `fondo.png`
- `logo.png`
- `imagen1.png`
- `imagen2.png`
- `imagen3.png`

El backend las sirve desde rutas como:

```text
http://localhost:3000/assets/logo.png
```

## Administrador inicial

El SQL crea este administrador para pruebas:

```text
Correo: admin@away.local
Contrasena: Admin123*
```

Tambien puedes crear o actualizar un administrador con:

```bash
npm run create-admin "Administrador Away" "admin@away.local" "Admin123*"
```

## Endpoints publicos

| Metodo | Ruta | Descripcion |
|---|---|---|
| GET | `/api/health` | Verifica que el servidor esta activo. |
| GET | `/api/game` | Informacion principal de Away. |
| GET | `/api/game/gallery` | Galeria con 3 imagenes. |
| GET | `/api/game/platforms` | Plataformas planeadas. |
| GET | `/api/game/early-access` | Beneficios del early access. |
| POST | `/api/users/register` | Registro de usuarios interesados. |

Ejemplo para registrar usuario:

```json
{
  "fullName": "Laura Martinez",
  "email": "laura@example.com",
  "country": "Colombia",
  "preferredPlatform": "PC",
  "wantsNews": true,
  "wantsEarlyAccess": true,
  "wantsToDonate": false
}
```

## Endpoints de administrador

Primero inicia sesion:

```http
POST /api/admin/login
```

Body:

```json
{
  "email": "admin@away.local",
  "password": "Admin123*"
}
```

La respuesta devuelve un `token`. En las demas rutas admin debes enviarlo en el header:

```text
Authorization: Bearer TU_TOKEN
```

| Metodo | Ruta | Descripcion |
|---|---|---|
| POST | `/api/admin/login` | Login del administrador. |
| GET | `/api/admin/users` | Lista usuarios registrados. |
| GET | `/api/admin/users/:id` | Ver detalle de un usuario. |
| PUT | `/api/admin/users/:id` | Editar usuario. |
| DELETE | `/api/admin/users/:id` | Eliminar usuario. |
| POST | `/api/admin/users/:id/messages` | Guardar mensaje individual. |
| POST | `/api/admin/messages/bulk` | Guardar mensaje masivo. |
| GET | `/api/admin/messages` | Ver mensajes guardados. |

Ejemplo para editar usuario:

```json
{
  "fullName": "Laura M. Martinez",
  "preferredPlatform": "Steam",
  "wantsEarlyAccess": true,
  "notes": "Interesada en probar la demo."
}
```

Ejemplo de mensaje individual:

```json
{
  "subject": "Gracias por registrarte en Away",
  "body": "Muy pronto enviaremos novedades sobre el desarrollo del juego."
}
```

Ejemplo de mensaje masivo:

```json
{
  "subject": "Nuevo avance de Away",
  "body": "Ya tenemos nuevas imagenes y mejoras para compartir.",
  "audience": "newsletter_subscribers"
}
```

Audiencias permitidas:

- `all_users`
- `newsletter_subscribers`
- `early_access_interested`

## Postman

Importa la coleccion:

```text
postman/Away Backend.postman_collection.json
```

La coleccion trae variable `base_url` con valor `http://localhost:3000`.

Cuando ejecutes **Login admin**, Postman guardara automaticamente el token en la variable `admin_token`. Despues podras probar las rutas protegidas sin copiar el token manualmente.

## Orden del proyecto

```text
src/
  app.js
  server.js
  config/
  controllers/
  data/
  middlewares/
  routes/
  utils/
database/
  schema.sql
postman/
  Away Backend.postman_collection.json
public/
  assets/
scripts/
  createAdmin.js
```

## Notas para la actividad

- Este proyecto es solo backend.
- Los mensajes del administrador se guardan en la base de datos; no se envia correo real.
- Las respuestas usan JSON para facilitar las pruebas en Postman.
- La autenticacion de administrador usa token tipo JWT firmado con `JWT_SECRET`.
