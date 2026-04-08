# Delivery Management API

API REST construida con NestJS y TypeORM para gestionar conductores, vehiculos y rutas de entrega.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior
- MySQL 8

## Instalacion

```bash
npm install
```

## Variables de entorno

Este proyecto usa dos archivos de entorno:

- `.env`: variables de la API NestJS. Puedes tomar como base `.env.example`.
- `.env.docker`: variables del contenedor de MySQL en Docker Compose. Puedes tomar como base `.env.docker.example`.

Para crear `.env`:

```bash
copy .env.example .env
```

En bash tambien puedes usar:

```bash
cp .env.example .env
```

Para crear `.env.docker`:

```bash
copy .env.docker.example .env.docker
```

En bash tambien puedes usar:

```bash
cp .env.docker.example .env.docker
```

Variables disponibles:

- `PORT`: puerto HTTP de la API.
- `DB_HOST`: host de la base de datos MySQL.
- `DB_PORT`: puerto de MySQL.
- `DB_USERNAME`: usuario de MySQL.
- `DB_PASSWORD`: contrasena de MySQL.
- `DB_NAME`: nombre de la base de datos.
- `DB_LOGGING`: habilita logs SQL de TypeORM (`true` o `false`).

## Ejecucion

### Desarrollo

```bash
npm run start:dev
```

La API queda disponible en:

```text
http://localhost:3000
```

### Produccion

```bash
npm run build
npm run start:prod
```

### Docker Compose

El repositorio incluye `docker-compose.yml` para levantar la API junto con MySQL:

```bash
docker compose up --build
```

Si quieres ejecutarlo en segundo plano:

```bash
docker compose up -d --build
```

Antes de levantar Docker Compose, asegúrate de tener:

- `.env` creado desde `.env.example` para la API.
- `.env.docker` creado desde `.env.docker.example` para MySQL.

Si aun no tienes los archivos de variables de entorno, puedes crearlos asi:

```bash
copy .env.example .env
copy .env.docker.example .env.docker
```

## Endpoints

Base URL:

```text
http://localhost:3000
```

### 1. Crear conductor

**Endpoint**

```http
POST /driver
```

**Que pide**

Body JSON:

```json
{
  "firstName": "Pedro",
  "lastName": "Sanchez"
}
```

Campos:

- `firstName`: `string`, obligatorio.
- `lastName`: `string`, obligatorio.

**Que devuelve**

```json
{
  "id": "8d919f7d-e61d-4475-b6cf-11ce5f06f31d",
  "firstName": "Pedro",
  "lastName": "Sanchez"
}
```

**cURL**

```bash
curl --location 'http://localhost:3000/driver' \
--header 'Content-Type: application/json' \
--data '{
  "firstName": "Pedro",
  "lastName": "Sanchez"
}'
```

### 2. Crear vehiculo

**Endpoint**

```http
POST /vehicle
```

**Que pide**

Body JSON:

```json
{
  "countryCode": "CO",
  "plateType": "PARTICULAR",
  "plate": "ABC123"
}
```

Campos:

- `countryCode`: `string`, obligatorio, codigo ISO alpha-2. Ejemplo: `CO`.
- `plateType`: `string`, opcional salvo cuando `countryCode` es `CO`. Valores permitidos:
  `PARTICULAR`, `OFICIAL`, `PUBLICO`, `DIPLOMATICO`, `IMPORTACION_TEMPORAL`, `REMOLQUE`, `ANTIGUO`.
- `plate`: `string`, obligatorio.

Reglas de validacion:

- Si `countryCode` es `CO`, la placa debe coincidir con el `plateType` seleccionado.
- Si `countryCode` no es `CO`, la placa debe ser alfanumerica y tener entre 4 y 12 caracteres.

**Que devuelve**

```json
{
  "id": "52a9d0a4-9d30-437c-a6bc-2c53896fbf42",
  "plate": "ABC123"
}
```

Nota: aunque el endpoint recibe `countryCode` y `plateType` para validar, actualmente la API solo persiste y devuelve la placa.

**cURL**

```bash
curl --location 'http://localhost:3000/vehicle' \
--header 'Content-Type: application/json' \
--data '{
  "countryCode": "CO",
  "plateType": "PARTICULAR",
  "plate": "ABC123"
}'
```

### 3. Crear ruta

**Endpoint**

```http
POST /route
```

**Que pide**

Body JSON:

```json
{
  "vehicleId": "52a9d0a4-9d30-437c-a6bc-2c53896fbf42",
  "driverId": "8d919f7d-e61d-4475-b6cf-11ce5f06f31d",
  "scheduledAt": "2026-04-08T14:00:00.000Z"
}
```

Campos:

- `vehicleId`: `string`, obligatorio, UUID de un vehiculo existente.
- `driverId`: `string`, obligatorio, UUID de un conductor existente.
- `scheduledAt`: `string`, obligatorio, fecha en formato ISO 8601.

**Que devuelve**

```json
{
  "routeId": "e6c52b6f-cfcf-42f1-937f-1c4c0fb2b6c8",
  "vehicleId": "52a9d0a4-9d30-437c-a6bc-2c53896fbf42",
  "driverId": "8d919f7d-e61d-4475-b6cf-11ce5f06f31d",
  "scheduledAt": "2026-04-08T14:00:00.000Z",
  "status": "PENDING",
  "startedAt": null,
  "deliveredAt": null
}
```

Si el conductor o el vehiculo no existen, la API responde `404 Not Found`.

**cURL**

```bash
curl --location 'http://localhost:3000/route' \
--header 'Content-Type: application/json' \
--data '{
  "vehicleId": "52a9d0a4-9d30-437c-a6bc-2c53896fbf42",
  "driverId": "8d919f7d-e61d-4475-b6cf-11ce5f06f31d",
  "scheduledAt": "2026-04-08T14:00:00.000Z"
}'
```

### 4. Actualizar estado de una ruta

**Endpoint**

```http
PATCH /route/:routeId/status
```

**Que pide**

Parametro de ruta:

- `routeId`: UUID de la ruta.

Body JSON:

```json
{
  "status": "IN_PROGRESS"
}
```

Campos:

- `status`: `string`, obligatorio. Valores permitidos: `PENDING`, `IN_PROGRESS`, `DELIVERED`.

Reglas de negocio:

- Solo se permite `PENDING -> IN_PROGRESS`.
- Solo se permite `IN_PROGRESS -> DELIVERED`.
- Cualquier otra transicion responde `400 Bad Request`.

**Que devuelve**

```json
{
  "success": true
}
```

**cURL**

```bash
curl --location --request PATCH 'http://localhost:3000/route/e6c52b6f-cfcf-42f1-937f-1c4c0fb2b6c8/status' \
--header 'Content-Type: application/json' \
--data '{
  "status": "IN_PROGRESS"
}'
```

### 5. Listar rutas

**Endpoint**

```http
GET /route
```

**Que pide**

No requiere body ni parametros.

**Que devuelve**

Un arreglo de rutas:

```json
[
  {
    "routeId": "e6c52b6f-cfcf-42f1-937f-1c4c0fb2b6c8",
    "vehicleId": "52a9d0a4-9d30-437c-a6bc-2c53896fbf42",
    "driverId": "8d919f7d-e61d-4475-b6cf-11ce5f06f31d",
    "scheduledAt": "2026-04-08T14:00:00.000Z",
    "status": "IN_PROGRESS",
    "startedAt": null,
    "deliveredAt": null
  }
]
```

**cURL**

```bash
curl --location 'http://localhost:3000/route'
```

## Respuestas de error

La API usa una estructura uniforme para errores. Ejemplo de error de validacion:

```json
{
  "code": "BAD_REQUEST",
  "message": "Validation failed",
  "details": {
    "errors": [
      {
        "property": "firstName",
        "constraints": {
          "isNotEmpty": "firstName should not be empty"
        },
        "children": []
      }
    ]
  },
  "path": "/driver",
  "timestamp": "2026-04-08T15:00:00.000Z"
}
```

Codigos usados por la aplicacion:

- `400 BAD_REQUEST`: errores de validacion o transiciones invalidas de estado.
- `404 NOT_FOUND`: recurso relacionado no encontrado, por ejemplo conductor o vehiculo.
- `500 INTERNAL_ERROR`: error inesperado del servidor.

## Scripts utiles

```bash
npm run build
npm run start
npm run start:dev
npm run start:prod
npm run test
npm run test:e2e
```
