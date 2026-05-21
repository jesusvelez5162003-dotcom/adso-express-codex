# Guion para video de prueba en Postman - Backend Away

## Introduccion

Hola, en este video voy a probar el backend de mi proyecto **Away**, un videojuego en desarrollo.  
Este backend fue realizado con **Express.js**, **JavaScript** y **MySQL usando XAMPP/phpMyAdmin**.

La prueba se realizara en **Postman**, porque por ahora la actividad corresponde solo a la parte backend.  
Las respuestas que veremos en formato JSON serian las que despues puede consumir una pagina web o frontend.

## 1. Verificar que el servidor funciona

Primero pruebo la ruta:

```http
GET /api/health
```

Esta ruta sirve para comprobar que el servidor esta encendido y respondiendo correctamente.

Si la respuesta muestra `ok: true`, significa que el backend esta funcionando.

## 2. Consultar la informacion del juego

Ahora pruebo:

```http
GET /api/game
```

Esta API devuelve la informacion principal del videojuego Away, como el nombre, la presentacion, la historia, el logo y la imagen de fondo.

Esta informacion se usaria en la pagina principal del juego.

## 3. Consultar la galeria

Luego pruebo:

```http
GET /api/game/gallery
```

Esta ruta devuelve las imagenes de la galeria del juego.  
En este caso se manejan tres imagenes: `imagen1.png`, `imagen2.png` e `imagen3.png`.

## 4. Consultar plataformas

Despues pruebo:

```http
GET /api/game/platforms
```

Esta API muestra las plataformas donde el juego podria estar disponible, como Steam, Epic Games Store o Itch.io.

## 5. Consultar beneficios de early access

Ahora pruebo:

```http
GET /api/game/early-access
```

Esta ruta muestra algunos beneficios que tendria un usuario al obtener el juego en acceso anticipado.

Por ejemplo, acceso a versiones de prueba, participacion en encuestas y reconocimiento dentro de la comunidad inicial.

## 6. Registrar un usuario

Ahora pruebo el registro de usuarios con:

```http
POST /api/users/register
```

En el body envio datos como nombre, correo, pais, plataforma preferida y si el usuario quiere recibir novedades, early access o apoyar el proyecto.

Esta API sirve para guardar en la base de datos a las personas interesadas en recibir informacion sobre Away.

Cuando responde con estado `201 Created`, significa que el usuario fue registrado correctamente.

## 7. Iniciar sesion como administrador

Despues pruebo el login del administrador:

```http
POST /api/admin/login
```

Aqui envio el correo y la contrasena del administrador.

Si los datos son correctos, el backend devuelve un token.  
Ese token sirve para proteger las rutas administrativas y demostrar que solo el administrador puede acceder a ellas.

## 8. Listar usuarios registrados

Ahora pruebo:

```http
GET /api/admin/users
```

Esta ruta permite que el administrador vea todos los usuarios que se han registrado.

Sirve para revisar la informacion almacenada en la base de datos.

## 9. Ver detalle de un usuario

Luego pruebo:

```http
GET /api/admin/users/:id
```

Esta ruta muestra la informacion completa de un usuario especifico.  
La uso para confirmar los datos antes de editar o eliminar.

## 10. Editar usuario

Ahora pruebo:

```http
PUT /api/admin/users/:id
```

Con esta API el administrador puede actualizar datos del usuario, como el nombre, la plataforma preferida, el interes en early access o notas internas.

Despues de editar, vuelvo a probar la ruta de ver usuario:

```http
GET /api/admin/users/:id
```

Esto lo hago para comprobar que los cambios quedaron guardados correctamente en la base de datos.

## 11. Enviar mensaje individual

Despues pruebo:

```http
POST /api/admin/users/:id/messages
```

Esta ruta permite guardar un mensaje dirigido a un usuario especifico.

En esta version el mensaje no se envia por correo real; queda guardado en la base de datos para poder consultarlo.

## 12. Enviar mensaje masivo

Ahora pruebo:

```http
POST /api/admin/messages/bulk
```

Esta API permite guardar un mensaje para varios usuarios.  
Se puede enviar a todos los usuarios, a los suscritos a novedades o a los interesados en early access.

## 13. Ver mensajes guardados

Luego pruebo:

```http
GET /api/admin/messages
```

Esta ruta muestra los mensajes que el administrador ha guardado, tanto individuales como masivos.

Sirve para comprobar que la funcion de mensajeria quedo registrada correctamente.

## 14. Eliminar usuario

Finalmente pruebo:

```http
DELETE /api/admin/users/:id
```

Esta API permite eliminar un usuario registrado.

Despues de eliminarlo, vuelvo a consultar:

```http
GET /api/admin/users/:id
```

Esto sirve para comprobar que el usuario ya no existe y que el backend responde que no fue encontrado.

## Cierre

Con estas pruebas se demuestra que el backend de Away permite:

- Consultar informacion publica del juego.
- Registrar usuarios interesados.
- Iniciar sesion como administrador.
- Listar, ver, editar y eliminar usuarios.
- Guardar mensajes individuales y masivos.

Esto confirma que las APIs principales del proyecto funcionan correctamente y que estan conectadas con la base de datos MySQL mediante XAMPP.
