# Implementación de CRUD de productos en DynamoDB con Express

El sistema de gestión de productos de una tienda en línea requiere la implementación de operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre una base de datos DynamoDB, expuestas a través de una API REST construida con Express. Los productos tienen atributos como nombre, precio, descripción y categoría. La API debe asegurar que los nombres de productos sean únicos y que los precios sean valores positivos. Además, se deben implementar pruebas unitarias con Jest para validar el funcionamiento de las operaciones CRUD.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 12 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de productos

**Objetivo:** Configurar el entorno de desarrollo y permitir la creación de nuevos productos en DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Configura el proyecto con Express y DynamoDB.
- Implementa la operación para crear un nuevo producto, asegurando la unicidad del nombre y la positividad del precio.
- Escribe pruebas unitarias en Jest para validar la creación de productos.

**Entregable:** API REST con endpoint para crear productos y pruebas unitarias en Jest.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que los nombres de productos deben ser únicos y los precios positivos.
- Utiliza Jest para escribir pruebas que cubran los casos de éxito y falla.

</details>

### Fase 2: Consulta y actualización de productos

**Objetivo:** Implementar endpoints para consultar y actualizar productos en DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa el endpoint para consultar un producto por su ID.
- Implementa el endpoint para actualizar un producto, manteniendo las validaciones de unicidad y positividad.
- Escribe pruebas unitarias en Jest para validar las operaciones de consulta y actualización.

**Entregable:** API REST con endpoints para consultar y actualizar productos y pruebas unitarias en Jest.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda validar la unicidad del nombre y la positividad del precio al actualizar productos.
- Utiliza Jest para escribir pruebas que cubran los casos de éxito y falla para las operaciones de consulta y actualización.

</details>

### Fase 3: Eliminación de productos y pruebas de integración

**Objetivo:** Implementar el endpoint para eliminar productos y escribir pruebas de integración para validar el flujo completo de CRUD.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa el endpoint para eliminar un producto por su ID.
- Escribe pruebas de integración en Jest para validar el flujo completo de CRUD (crear, consultar, actualizar, eliminar).

**Entregable:** API REST con endpoint para eliminar productos y pruebas de integración en Jest.

<details>
<summary>Pistas de conocimiento</summary>

- Asegúrate de que las pruebas de integración cubran el flujo completo de CRUD.
- Utiliza Jest para escribir pruebas que validen la correcta eliminación de productos.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en una API REST?
- **paraQueSirve**: ¿Para qué sirve validar la unicidad del nombre y la positividad del precio al crear o actualizar un producto?
- **comoSeUsa**: ¿Cómo se usa Jest para escribir pruebas unitarias y de integración?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD en una API REST?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de una API REST con operaciones CRUD sobre DynamoDB?

## Criterios de Evaluacion

- Implementación correcta del endpoint para crear productos con validaciones de unicidad y positividad.
- Implementación correcta del endpoint para consultar productos.
- Implementación correcta del endpoint para actualizar productos con validaciones de unicidad y positividad.
- Implementación correcta del endpoint para eliminar productos.
- Escrituras de pruebas unitarias y de integración en Jest que cubran todos los casos de éxito y falla para las operaciones CRUD.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de productos | Validación de datos y orquestación del caso de uso de creación | `src/application/use-cases/create-product.service.ts:CreateProductService` | La API Express arranca con la configuración local provista por infra-local y expone POST /products.; Una creación con identificador, nombre y precio válidos responde 201 y deja el producto persistido en DynamoDB.; Una creación inválida responde 400 sin escribir y un identificador duplicado responde 409 sin sobrescribir el producto existente.; Las pruebas unitarias en Jest aíslan la creación mediante el puerto de persistencia y cubren éxito, validación y fallo del colaborador. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de productos | Adaptación del caso de uso de creación a HTTP con Express y mapeo de errores | `src/infrastructure/http/controllers/product-creation.controller.ts:ProductCreationController` | La API Express arranca con la configuración local provista por infra-local y expone POST /products.; Una creación con identificador, nombre y precio válidos responde 201 y deja el producto persistido en DynamoDB.; Una creación inválida responde 400 sin escribir y un identificador duplicado responde 409 sin sobrescribir el producto existente.; Las pruebas unitarias en Jest aíslan la creación mediante el puerto de persistencia y cubren éxito, validación y fallo del colaborador. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de productos | Persistencia CRUD, condiciones de escritura y traducción de errores de DynamoDB | `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts:DynamoProductRepository` | La API Express arranca con la configuración local provista por infra-local y expone POST /products.; Una creación con identificador, nombre y precio válidos responde 201 y deja el producto persistido en DynamoDB.; Una creación inválida responde 400 sin escribir y un identificador duplicado responde 409 sin sobrescribir el producto existente.; Las pruebas unitarias en Jest aíslan la creación mediante el puerto de persistencia y cubren éxito, validación y fallo del colaborador. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Consulta y actualización de productos | Consulta de productos y distinción entre ausencia y fallo de dependencia | `src/application/use-cases/get-product.service.ts:GetProductService` | GET /products/:id responde 200 con el producto existente y 404 cuando no existe.; PUT /products/:id responde 200 con los cambios válidos, 400 ante datos inválidos y 404 cuando el producto no existe.; Una actualización exitosa conserva el identificador y solo modifica los atributos permitidos.; Las pruebas unitarias en Jest aíslan servicios, controladores y persistencia, y distinguen ausencia de producto de fallo de DynamoDB. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Consulta y actualización de productos | Validación de cambios, preservación de identidad y actualización consistente | `src/application/use-cases/update-product.service.ts:UpdateProductService` | GET /products/:id responde 200 con el producto existente y 404 cuando no existe.; PUT /products/:id responde 200 con los cambios válidos, 400 ante datos inválidos y 404 cuando el producto no existe.; Una actualización exitosa conserva el identificador y solo modifica los atributos permitidos.; Las pruebas unitarias en Jest aíslan servicios, controladores y persistencia, y distinguen ausencia de producto de fallo de DynamoDB. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Consulta y actualización de productos | Exposición de consulta y actualización con Express y traducción de resultados HTTP | `src/infrastructure/http/controllers/product-maintenance.controller.ts:ProductMaintenanceController` | GET /products/:id responde 200 con el producto existente y 404 cuando no existe.; PUT /products/:id responde 200 con los cambios válidos, 400 ante datos inválidos y 404 cuando el producto no existe.; Una actualización exitosa conserva el identificador y solo modifica los atributos permitidos.; Las pruebas unitarias en Jest aíslan servicios, controladores y persistencia, y distinguen ausencia de producto de fallo de DynamoDB. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Eliminación de productos y pruebas de integración | Eliminación condicionada y confirmación veraz del resultado | — | DELETE /products/:id responde 204 únicamente cuando el producto fue eliminado y 404 cuando no existe.; Una consulta posterior a un borrado exitoso confirma que el producto ya no está disponible.; Un fallo de persistencia nunca se presenta como una eliminación exitosa.; La suite de integración en Jest recorre creación, consulta, actualización y eliminación contra el DynamoDB local de infra-local y comprueba el estado persistido después de cada operación. | — | — |
| f3 — Eliminación de productos y pruebas de integración | Exposición del borrado con Express y mapeo veraz de respuestas | — | DELETE /products/:id responde 204 únicamente cuando el producto fue eliminado y 404 cuando no existe.; Una consulta posterior a un borrado exitoso confirma que el producto ya no está disponible.; Un fallo de persistencia nunca se presenta como una eliminación exitosa.; La suite de integración en Jest recorre creación, consulta, actualización y eliminación contra el DynamoDB local de infra-local y comprueba el estado persistido después de cada operación. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products/{id}`
  - `PUT /products/{id}`
  - `DELETE /products/{id}`

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
