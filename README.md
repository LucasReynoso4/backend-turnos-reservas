# Backend Turnos y Reservas

Proyecto del curso de Programación Backend I de Coderhouse.

Es el backend de un sistema de turnos y reservas. Por ahora maneja el recurso **services** (los servicios que se pueden reservar, por ejemplo una consulta médica o un corte de pelo).

- **Pre entrega 1:** clase `ServiceManager` para administrar los servicios en memoria.
- **Pre entrega 2:** API REST con Express 5 que expone endpoints para consultar, crear, actualizar, eliminar y filtrar servicios usando el `ServiceManager`.

Los datos se guardan en memoria, así que se pierden cada vez que se reinicia el servidor.

## Tecnologías

- Node.js (ESM)
- Express 5
- dotenv

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/LucasReynoso4/backend-turnos-reservas.git
cd backend-turnos-reservas
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto copiando `.env.example` y completar los valores:

```
PORT=8080
NODE_ENV=development
```

## Ejecución

```bash
npm start
```

El servidor queda escuchando en `http://localhost:8080` (o el puerto que se haya puesto en `PORT`).

## Variables de entorno

| Variable   | Descripción                                                | Ejemplo       |
|------------|------------------------------------------------------------|---------------|
| `PORT`     | Puerto donde levanta el servidor (tiene que ser un número) | `8080`        |
| `NODE_ENV` | Entorno de ejecución: `development`, `production` o `test` | `development` |

Si falta alguna de las dos o tiene un valor inválido, la aplicación no arranca y muestra un mensaje de error en la consola.

## Recurso services

| Campo         | Tipo    | Descripción                              |
|---------------|---------|------------------------------------------|
| `id`          | number  | Se genera automáticamente (no se envía)  |
| `name`        | string  | Nombre del servicio                      |
| `description` | string  | Descripción del servicio                 |
| `duration`    | number  | Duración en minutos                      |
| `price`       | number  | Precio del servicio                      |
| `category`    | string  | Categoría (ej: salud, peluqueria)        |
| `available`   | boolean | Si el servicio está disponible o no      |

## Endpoints

| Método | Ruta                 | Descripción                                              |
|--------|----------------------|----------------------------------------------------------|
| GET    | `/api/services`      | Lista todos los servicios. Admite filtros `category` y `available` |
| GET    | `/api/services/:sid` | Devuelve un servicio por id                              |
| POST   | `/api/services`      | Crea un servicio                                         |
| PUT    | `/api/services/:sid` | Actualiza un servicio (no se puede cambiar el id)        |
| DELETE | `/api/services/:sid` | Elimina un servicio                                      |

### Formato de las respuestas

Respuesta correcta:

```json
{
  "status": "success",
  "payload": []
}
```

Respuesta con error:

```json
{
  "status": "error",
  "message": "Servicio no encontrado"
}
```

### Códigos de estado

| Código | Cuándo                                                      |
|--------|-------------------------------------------------------------|
| 200    | La operación salió bien                                     |
| 201    | Se creó el servicio                                         |
| 400    | Datos incompletos o inválidos, id con formato inválido, filtro inválido |
| 404    | El servicio no existe                                       |
| 500    | Error inesperado del servidor                               |

## Ejemplos de uso

Se pueden probar con Postman, Insomnia o Thunder Client. En los POST y PUT hay que mandar el body como JSON (`Content-Type: application/json`).

### Crear un servicio

`POST /api/services`

```json
{
  "name": "Consulta médica general",
  "description": "Consulta de atención primaria",
  "duration": 30,
  "price": 12000,
  "category": "salud",
  "available": true
}
```

Respuesta `201`:

```json
{
  "status": "success",
  "message": "Servicio creado",
  "payload": {
    "id": 1,
    "name": "Consulta médica general",
    "description": "Consulta de atención primaria",
    "duration": 30,
    "price": 12000,
    "category": "salud",
    "available": true
  }
}
```

Si falta algún campo responde `400`:

```json
{
  "status": "error",
  "message": "Servicio incompleto: son obligatorios name, description, duration, price, category y available"
}
```

Tampoco se puede mandar el `id` en el body, porque lo genera el servidor.

### Listar servicios

- `GET /api/services` → todos los servicios
- `GET /api/services?category=salud` → solo los de la categoría salud (no distingue mayúsculas)
- `GET /api/services?available=true` → solo los disponibles
- `GET /api/services?available=false` → solo los no disponibles
- `GET /api/services?category=salud&available=true` → se pueden combinar

Si no hay coincidencias devuelve `payload: []`. Si `available` no es `true` o `false` responde `400`.

### Buscar un servicio por id

- `GET /api/services/1` → `200` con el servicio
- `GET /api/services/99` → `404` Servicio no encontrado
- `GET /api/services/abc` → `400` El id tiene que ser un numero valido

### Actualizar un servicio

`PUT /api/services/1`

```json
{
  "price": 15000,
  "available": false
}
```

Responde `200` con el servicio actualizado. Solo se modifican los campos que se envían. Si se manda `id` en el body responde `400`, y si el servicio no existe responde `404`.

### Eliminar un servicio

- `DELETE /api/services/1` → `200` con el servicio eliminado
- `DELETE /api/services/99` → `404` Servicio no encontrado

## Estructura del proyecto

```
backend-turnos-reservas/
├── src/
│   ├── config/
│   │   └── env.config.js      # carga y valida las variables de entorno
│   ├── managers/
│   │   └── ServiceManager.js  # logica de los servicios
│   ├── app.js                 # configuracion de express y endpoints
│   └── server.js              # levanta el servidor
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```
