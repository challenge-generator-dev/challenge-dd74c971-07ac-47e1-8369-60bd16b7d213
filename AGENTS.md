# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de productos en DynamoDB con Express**.

| | |
|---|---|
| Tema | CRUD de productos con Express y DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera con puertos y adaptadores: dominio y casos de uso independientes, Express como adaptador HTTP de entrada, DynamoDB como adaptador de persistencia y composición de dependencias en la raíz de la aplicación. |
| Tiempo estimado | 12 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @types/supertest 7.2.1
- express 4.22.3
- ts-node 10.9.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `npm install --no-audit --no-fund && npm run build && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de productos**: API REST con endpoint para crear productos y pruebas unitarias en Jest.
- **Fase 2 — Consulta y actualización de productos**: API REST con endpoints para consultar y actualizar productos y pruebas unitarias en Jest.
- **Fase 3 — Eliminación de productos y pruebas de integración**: API REST con endpoint para eliminar productos y pruebas de integración en Jest.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/use-cases/create-product.service.ts` — La pieza p1 (Validación de datos y orquestación del caso de uso de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/product-creation.controller.ts` — La pieza p2 (Adaptación del caso de uso de creación a HTTP con Express y mapeo de errores, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts` — La pieza p3 (Persistencia CRUD, condiciones de escritura y traducción de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/use-cases/get-product.service.ts` — La pieza p4 (Consulta de productos y distinción entre ausencia y fallo de dependencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/use-cases/update-product.service.ts` — La pieza p5 (Validación de cambios, preservación de identidad y actualización consistente, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/product-maintenance.controller.ts` — La pieza p6 (Exposición de consulta y actualización con Express y traducción de resultados HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/dynamo-db.client.ts` — absorbida: fuga de la pieza p6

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (32)

- `package.json`
- `tsconfig.json`
- `src/config/environment.ts`
- `src/domain/models/product.ts`
- `src/domain/models/create-product.input.ts`
- `src/domain/models/update-product.input.ts`
- `src/domain/models/contract.types.ts`
- `src/domain/errors/product.errors.ts`
- `src/application/use-cases/create-product.service.ts`
- `src/infrastructure/http/controllers/product-creation.controller.ts`
- `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts`
- `src/application/use-cases/get-product.service.ts`
- `src/application/use-cases/update-product.service.ts`
- `src/infrastructure/http/controllers/product-maintenance.controller.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/domain/ports/product.repository.ts`
- `src/domain/ports/create-product.use-case.ts`
- `src/domain/ports/get-product.use-case.ts`
- `src/domain/ports/update-product.use-case.ts`
- `src/domain/ports/delete-product.use-case.ts`
- `src/application/use-cases/delete-product.service.ts`
- `src/infrastructure/persistence/dynamodb/dynamo-db.client.ts`
- `src/infrastructure/http/controllers/product-deletion.controller.ts`
- `src/infrastructure/http/routes/product.routes.ts`
- `src/infrastructure/http/middlewares/error-handler.ts`
- `src/main.ts`
- `src/app.ts`
- `src/server.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src/` (presente)
- `src/config/` (presente)
- `src/domain/` (presente)
- `src/domain/errors/` (presente)
- `src/domain/models/` (presente)
- `src/domain/ports/` (presente)
- `src/application/` (presente)
- `src/application/use-cases/` (presente)
- `src/infrastructure/` (presente)
- `src/infrastructure/http/` (presente)
- `src/infrastructure/http/controllers/` (presente)
- `src/infrastructure/http/middlewares/` (presente)
- `src/infrastructure/http/routes/` (presente)
- `src/infrastructure/persistence/` (presente)
- `src/infrastructure/persistence/dynamodb/` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal ligera con puertos y adaptadores: dominio y casos de uso independientes, Express como adaptador HTTP de entrada, DynamoDB como adaptador de persistencia y composición de dependencias en la raíz de la aplicación.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c1-3)
- Mision: Persistir y consultar productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
