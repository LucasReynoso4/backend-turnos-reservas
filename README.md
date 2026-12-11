# Backend Turnos y Reservas

Proyecto del curso de Programación Backend I de Coderhouse.

Es el backend de un sistema de turnos y reservas. En esta primera pre entrega armé la clase `ServiceManager`, que administra los servicios que se pueden reservar (por ejemplo un corte de pelo, un masaje, una consulta). Por ahora los servicios se guardan en memoria en un array, así que los datos se pierden cuando termina la ejecución.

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

Esto ejecuta `src/server.js`, que crea una instancia de `ServiceManager` y prueba todos sus métodos. Los resultados se muestran en la terminal.

## Variables de entorno

| Variable   | Descripción                                   | Ejemplo       |
|------------|-----------------------------------------------|---------------|
| `PORT`     | Puerto de la aplicación (tiene que ser un número) | `8080`        |
| `NODE_ENV` | Entorno de ejecución: `development`, `production` o `test` | `development` |

Si falta alguna de las dos o tiene un valor inválido, la aplicación se detiene y muestra un mensaje de error en la consola.

## Recurso services

Cada servicio tiene esta estructura:

| Campo         | Tipo    | Descripción                              |
|---------------|---------|------------------------------------------|
| `id`          | number  | Se genera automáticamente (no se envía)  |
| `name`        | string  | Nombre del servicio                      |
| `description` | string  | Descripción del servicio                 |
| `duration`    | number  | Duración en minutos                      |
| `price`       | number  | Precio del servicio                      |
| `category`    | string  | Categoría (ej: Peluquería, Salud)        |
| `available`   | boolean | Si el servicio está disponible o no      |

Ejemplo:

```json
{
  "id": 1,
  "name": "Corte de pelo",
  "description": "Corte clasico con lavado incluido",
  "duration": 30,
  "price": 8000,
  "category": "Peluqueria",
  "available": true
}
```

## Uso de ServiceManager

```js
import ServiceManager from "./managers/ServiceManager.js";

const manager = new ServiceManager();
```

### addService(serviceData)

Agrega un servicio y le asigna un id. Todos los campos son obligatorios (`available: false` es válido). Si falta alguno, tira un error.

```js
const servicio = manager.addService({
  name: "Corte de pelo",
  description: "Corte clasico con lavado incluido",
  duration: 30,
  price: 8000,
  category: "Peluqueria",
  available: true,
});
// { id: 1, name: "Corte de pelo", ... }

try {
  manager.addService({ name: "Manicura", price: 6000 });
} catch (error) {
  console.log(error.message);
  // Servicio incompleto: son obligatorios name, description, duration, price, category y available
}
```

### getServices()

Devuelve todos los servicios.

```js
manager.getServices();
// [ { id: 1, ... }, { id: 2, ... } ]
```

### getServiceById(id)

Devuelve el servicio con ese id o `null` si no existe.

```js
manager.getServiceById(1);  // { id: 1, name: "Corte de pelo", ... }
manager.getServiceById(99); // null
```

### updateService(id, updatedData)

Actualiza los campos que se le pasan. El id no se puede modificar (si viene en los datos se ignora). Devuelve `null` si el servicio no existe.

```js
manager.updateService(1, { price: 9500, available: false });
// { id: 1, name: "Corte de pelo", price: 9500, available: false, ... }

manager.updateService(99, { price: 1000 }); // null
```

### deleteService(id)

Elimina el servicio y lo devuelve. Devuelve `null` si no existe.

```js
manager.deleteService(1);  // { id: 1, name: "Corte de pelo", ... }
manager.deleteService(99); // null
```

## Estructura del proyecto

```
backend-turnos-reservas/
├── src/
│   ├── config/
│   │   └── env.config.js
│   ├── managers/
│   │   └── ServiceManager.js
│   ├── app.js
│   └── server.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```
