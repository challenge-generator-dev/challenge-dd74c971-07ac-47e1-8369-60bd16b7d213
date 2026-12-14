# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/use-cases/create-product.service.ts` — La pieza p1 (Validación de datos y orquestación del caso de uso de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/product-creation.controller.ts` — La pieza p2 (Adaptación del caso de uso de creación a HTTP con Express y mapeo de errores, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts` — La pieza p3 (Persistencia CRUD, condiciones de escritura y traducción de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/use-cases/get-product.service.ts` — La pieza p4 (Consulta de productos y distinción entre ausencia y fallo de dependencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/use-cases/update-product.service.ts` — La pieza p5 (Validación de cambios, preservación de identidad y actualización consistente, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/product-maintenance.controller.ts` — La pieza p6 (Exposición de consulta y actualización con Express y traducción de resultados HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/dynamo-db.client.ts` — absorbida: fuga de la pieza p6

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

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c1-3)

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 12 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de productos — objetivo: Configurar el entorno de desarrollo y permitir la creación de nuevos productos en DynamoDB. — entregable (NO resolver): API REST con endpoint para crear productos y pruebas unitarias en Jest.
- Fase 2: Consulta y actualización de productos — objetivo: Implementar endpoints para consultar y actualizar productos en DynamoDB. — entregable (NO resolver): API REST con endpoints para consultar y actualizar productos y pruebas unitarias en Jest.
- Fase 3: Eliminación de productos y pruebas de integración — objetivo: Implementar el endpoint para eliminar productos y escribir pruebas de integración para validar el flujo completo de CRUD. — entregable (NO resolver): API REST con endpoint para eliminar productos y pruebas de integración en Jest.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "ts-node": "10.9.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/config/environment.ts ===
const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'products';

export interface DynamoDbEnvironment {
  readonly tableName: string;
  readonly region: string;
  readonly endpoint?: string;
  readonly isLocalEndpoint: boolean;
}

export interface AppEnvironment {
  readonly serviceName: string;
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly dynamodb: DynamoDbEnvironment;
}

function firstNonEmpty(
  source: NodeJS.ProcessEnv,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = source[key]?.trim();
    if (value) {
      return value;
    }
  }
  return undefined;
}

function readPort(source: NodeJS.ProcessEnv): number {
  const rawPort = firstNonEmpty(source, ['PORT']);
  if (!rawPort) {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawPort);
  const isValidPort =
    Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535;

  return isValidPort ? parsedPort : DEFAULT_PORT;
}

function readEndpoint(source: NodeJS.ProcessEnv): string | undefined {
  return firstNonEmpty(source, ['DYNAMODB_ENDPOINT']);
}

/**
 * Construye la configuración sin conectarse a ningún servicio externo.
 * Los valores locales permiten compilar, probar y arrancar el proceso incluso
 * cuando DynamoDB no está disponible; la conexión se valida en el adaptador.
 */
export function loadEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): AppEnvironment {
  const nodeEnv = firstNonEmpty(source, ['NODE_ENV']) ?? 'development';
  const port = readPort(source);
  const awsRegion =
    firstNonEmpty(source, ['AWS_REGION', 'AWS_DEFAULT_REGION']) ??
    DEFAULT_AWS_REGION;
  const tableName =
    firstNonEmpty(source, ['DYNAMODB_TABLE_NAME', 'PRODUCTS_TABLE_NAME']) ??
    DEFAULT_TABLE_NAME;
  const endpoint = readEndpoint(source);

  return {
    serviceName: 'product-api',
    nodeEnv,
    port,
    awsRegion,
    dynamodb: {
      tableName,
      region: awsRegion,
      endpoint,
      isLocalEndpoint: endpoint !== undefined,
    },
  };
}

export const environment: AppEnvironment = loadEnvironment();
export const env: AppEnvironment = environment;
export const config: AppEnvironment = environment;

export default environment;

// === ARCHIVO: src/domain/models/product.ts ===
/**
 * Representación de un producto dentro del dominio.
 * No contiene referencias a Express, DynamoDB ni a ningún otro adaptador.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  category?: string;
}

export type ProductId = Product['id'];
export type ProductName = Product['name'];
export type ProductPrice = Product['price'];

/**
 * Crea una copia explícita del producto para evitar propagar propiedades
 * adicionales que pudieran llegar desde una capa de infraestructura.
 */
export function createProductSnapshot(product: Product): Product {
  const snapshot: Product = {
    id: product.id,
    name: product.name,
    price: product.price,
  };

  if (product.description !== undefined) {
    snapshot.description = product.description;
  }

  if (product.category !== undefined) {
    snapshot.category = product.category;
  }

  return snapshot;
}

/**
 * Verificación estructural para valores recuperados de una fuente externa.
 * Las reglas de negocio se aplican en los casos de uso antes de persistir.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasValidIdentity =
    typeof candidate.id === 'string' && typeof candidate.name === 'string';
  const hasValidPrice =
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    candidate.price > 0;
  const hasValidDescription =
    candidate.description === undefined ||
    typeof candidate.description === 'string';
  const hasValidCategory =
    candidate.category === undefined ||
    typeof candidate.category === 'string';

  return (
    hasValidIdentity &&
    hasValidPrice &&
    hasValidDescription &&
    hasValidCategory
  );
}

// === ARCHIVO: src/domain/models/create-product.input.ts ===
/**
 * Datos necesarios para registrar un producto.
 * El identificador lo aporta quien invoca el caso de uso para que la
 * operación pueda ser idempotente a nivel de validación de duplicados.
 */
export interface CreateProductInput {
  id: string;
  name: string;
  price: number;
  description?: string;
  category?: string;
}

export type CreateProductField = keyof CreateProductInput;

export const REQUIRED_CREATE_PRODUCT_FIELDS = [
  'id',
  'name',
  'price',
] as const;

export const OPTIONAL_CREATE_PRODUCT_FIELDS = [
  'description',
  'category',
] as const;

/**
 * Comprueba únicamente la forma del objeto recibido. No normaliza el nombre
 * ni decide si el producto puede crearse: esas reglas pertenecen al caso de uso.
 */
export function isCreateProductInput(
  value: unknown,
): value is CreateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasRequiredFields =
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price);
  const hasValidOptionalFields =
    (candidate.description === undefined ||
      typeof candidate.description === 'string') &&
    (candidate.category === undefined ||
      typeof candidate.category === 'string');

  return hasRequiredFields && hasValidOptionalFields;
}

// === ARCHIVO: src/domain/models/update-product.input.ts ===
/**
 * Campos modificables de un producto. El identificador se toma de la ruta y
 * por eso no forma parte de esta entrada: una actualización nunca cambia el id.
 */
export interface UpdateProductInput {
  name?: string;
  price?: number;
  description?: string;
  category?: string;
}

export const UPDATABLE_PRODUCT_FIELDS = [
  'name',
  'price',
  'description',
  'category',
] as const;

export type UpdatableProductField =
  (typeof UPDATABLE_PRODUCT_FIELDS)[number];

/**
 * Permite distinguir una petición vacía de una actualización real antes de
 * acceder al repositorio. Una propiedad presente con valor undefined no se
 * considera una modificación efectiva.
 */
export function hasAtLeastOneUpdatableField(
  input: UpdateProductInput,
): boolean {
  return UPDATABLE_PRODUCT_FIELDS.some(
    (field) => input[field] !== undefined,
  );
}

export function isUpdateProductInput(
  value: unknown,
): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasValidName =
    candidate.name === undefined || typeof candidate.name === 'string';
  const hasValidPrice =
    candidate.price === undefined ||
    (typeof candidate.price === 'number' &&
      Number.isFinite(candidate.price));
  const hasValidDescription =
    candidate.description === undefined ||
    typeof candidate.description === 'string';
  const hasValidCategory =
    candidate.category === undefined ||
    typeof candidate.category === 'string';

  return (
    hasValidName &&
    hasValidPrice &&
    hasValidDescription &&
    hasValidCategory
  );
}

// === ARCHIVO: src/domain/models/contract.types.ts ===
import { Product } from './product';

/**
 * Tipos auxiliares compartidos por los adaptadores para representar el
 * contrato HTTP sin acoplar el dominio a Express.
 */
export type Sin = undefined;
export type Cuerpo = Record<string, unknown>;
export type SinCuerpo = Sin;
export type CuerpoVacio = Record<string, never>;
export type NoContentBody = SinCuerpo;
export type EmptyResponseBody = SinCuerpo;

export type ProductResponse = Product;
export type ProductCollectionResponse = Product[];
export type SuccessfulWriteStatus = 200 | 201;
export type SuccessfulHttpStatus = SuccessfulWriteStatus | 204;

export interface RespuestaSinCuerpo {
  readonly statusCode: 204;
  readonly body?: SinCuerpo;
}

export interface ErrorResponseBody {
  readonly code: string;
  readonly message: string;
  readonly details?: Record<string, unknown>;
}

export function crearRespuestaSinCuerpo(): RespuestaSinCuerpo {
  return { statusCode: 204 };
}

export function esCuerpoVacio(value: unknown): value is CuerpoVacio {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.keys(value).length === 0;
}

// === ARCHIVO: src/domain/errors/product.errors.ts ===
export type ProductErrorCode =
  | 'PRODUCT_VALIDATION_ERROR'
  | 'PRODUCT_NOT_FOUND'
  | 'PRODUCT_CONFLICT'
  | 'DUPLICATE_PRODUCT_NAME'
  | 'PRODUCT_ALREADY_EXISTS'
  | 'PRODUCT_PERSISTENCE_UNAVAILABLE';

export type ProductErrorDetails = Record<string, unknown>;

/**
 * Base de errores controlados del dominio. Los adaptadores HTTP pueden usar
 * statusCode y code sin conocer los detalles de cada operación.
 */
export class ProductDomainError extends Error {
  readonly code: ProductErrorCode;
  readonly statusCode: number;
  readonly details?: ProductErrorDetails;

  constructor(
    message: string,
    code: ProductErrorCode,
    statusCode: number,
    details?: ProductErrorDetails,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = new.target.name;
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ProductValidationError extends ProductDomainError {
  constructor(message: string, details?: ProductErrorDetails) {
    super(message, 'PRODUCT_VALIDATION_ERROR', 400, details);
  }
}

export class ProductNotFoundError extends ProductDomainError {
  constructor(productId?: string) {
    const message = productId
      ? `Product with id "${productId}" was not found.`
      : 'Product was not found.';

    super(
      message,
      'PRODUCT_NOT_FOUND',
      404,
      productId ? { productId } : undefined,
    );
  }
}

export class ProductConflictError extends ProductDomainError {
  constructor(message: string, details?: ProductErrorDetails) {
    super(message, 'PRODUCT_CONFLICT', 409, details);
  }
}

export class DuplicateProductNameError extends ProductConflictError {
  constructor(productName?: string) {
    const message = productName
      ? `A product named "${productName}" already exists.`
      : 'A product with the same name already exists.';

    super(message, productName ? { productName } : undefined);
    this.name = new.target.name;
    Object.defineProperty(this, 'code', {
      value: 'DUPLICATE_PRODUCT_NAME',
      enumerable: true,
    });
  }
}

export class ProductAlreadyExistsError extends ProductConflictError {
  constructor(productId?: string) {
    const message = productId
      ? `A product with id "${productId}" already exists.`
      : 'A product with the same identifier already exists.';

    super(message, productId ? { productId } : undefined);
    this.name = new.target.name;
    Object.defineProperty(this, 'code', {
      value: 'PRODUCT_ALREADY_EXISTS',
      enumerable: true,
    });
  }
}

export class ProductPersistenceUnavailableError extends ProductDomainError {
  constructor(operation = 'unknown', cause?: unknown) {
    super(
      `Product persistence is unavailable while executing ${operation}.`,
      'PRODUCT_PERSISTENCE_UNAVAILABLE',
      503,
      { operation },
      cause === undefined ? undefined : { cause },
    );
  }
}

export {
  ProductValidationError as InvalidProductError,
  ProductValidationError as InvalidProductDataError,
  DuplicateProductNameError as ProductNameAlreadyExistsError,
  ProductPersistenceUnavailableError as PersistenceUnavailableError,
  ProductPersistenceUnavailableError as ProductRepositoryUnavailableError,
};

// === ARCHIVO: src/application/use-cases/create-product.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductInput } from '../../domain/models/create-product.input';
import { Product, createProductSnapshot } from '../../domain/models/product';
import {
  ProductDomainError,
  ProductPersistenceUnavailableError,
  ProductValidationError,
} from '../../domain/errors/product.errors';
import { ProductRepository } from '../../domain/ports/product.repository';

/**
 * Caso de uso de creación de productos.
 *
 * Valida la entrada antes de tocar la persistencia, construye el producto y
 * delega el almacenamiento exactamente una vez. Los errores de negocio se
 * propagan tal cual; cualquier fallo desconocido se traduce a indisponibilidad
 * de la dependencia para que el adaptador HTTP pueda responder 503.
 */
export class CreateProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async create(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  private assertValid(input: CreateProductInput): void {
    throw new Error('TODO(reto): assertValid');
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/product-creation.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response } from 'express';
import { CreateProductInput } from '../../../domain/models/create-product.input';
import {
  ProductConflictError,
  ProductDomainError,
  ProductValidationError,
} from '../../../domain/errors/product.errors';
import { CreateProductUseCase } from '../../../domain/ports/create-product.use-case';

interface ErrorResponseBody {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

/**
 * Adaptador HTTP de la creación de productos.
 *
 * Solo traduce la petición al contrato del caso de uso y mapea el resultado o
 * el error a una respuesta Express. No contiene reglas de negocio ni acceso a
 * DynamoDB.
 */
export class ProductCreationController {
  constructor(private readonly createProductUseCase: CreateProductUseCase) {}

  async handle(request: Request, response: Response): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private toCreateProductInput(body: unknown): CreateProductInput {
    throw new Error('TODO(reto): toCreateProductInput');
  }

  private respondWithError(response: Response, error: unknown): void {
    throw new Error('TODO(reto): respondWithError');
  }

  private sendError(
    response: Response,
    statusCode: number,
    code: string,
    message: string,
    details?: Record<string, unknown>,
  ): void {
    throw new Error('TODO(reto): sendError');
  }
}

// === ARCHIVO: src/infrastructure/persistence/dynamodb/dynamo-product.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, createProductSnapshot } from '../../../domain/models/product';
import {
  ProductAlreadyExistsError,
  ProductDomainError,
  ProductNotFoundError,
  ProductPersistenceUnavailableError,
} from '../../../domain/errors/product.errors';
import { DynamoDbClient } from './dynamo-db.client';

const DEFAULT_TABLE_NAME = 'products';
const PRODUCT_PARTITION_PREFIX = 'PRODUCT#';
const PRODUCT_METADATA_SORT_KEY = 'METADATA';
const PRODUCT_ENTITY_TYPE = 'PRODUCT';
const NAME_LOCK_PREFIX = 'NAME#';
const NAME_LOCK_SORT_KEY = 'PRODUCT';
const NAME_LOCK_ENTITY_TYPE = 'PRODUCT_NAME_LOCK';

export interface DynamoProductKey {
  PK: string;
  SK: string;
}

export interface DynamoGetInput {
  tableName: string;
  key: DynamoProductKey;
}

export interface DynamoPutInput {
  tableName: string;
  item: Record<string, unknown>;
  conditionExpression?: string;
  expressionAttributeValues?: Record<string, unknown>;
}

export interface DynamoDeleteInput {
  tableName: string;
  key: DynamoProductKey;
  conditionExpression?: string;
}

export interface DynamoTransactPutItem {
  put: DynamoPutInput;
}

export interface DynamoTransactWriteInput {
  items: DynamoTransactPutItem[];
}

/**
 * Vista estructural del cliente de DynamoDB que necesita el repositorio.
 *
 * Se consume por su forma para que las pruebas puedan inyectar un doble sin
 * levantar DynamoDB ni depender de la configuración interna del cliente real.
 */
export interface DynamoDbClientContract {
  get(input: DynamoGetInput): Promise<Record<string, unknown> | undefined>;
  put(input: DynamoPutInput): Promise<void>;
  delete(input: DynamoDeleteInput): Promise<void>;
  transactWrite(input: DynamoTransactWriteInput): Promise<void>;
}

/**
 * Adaptador de persistencia de productos sobre DynamoDB.
 *
 * Es el único punto que construye claves, ítems y condiciones de escritura.
 * Traduce los fallos condicionales a conflicto o ausencia y cualquier otro
 * fallo a indisponibilidad de persistencia, sin devolver falsos éxitos.
 */
export class DynamoProductRepository {
  private readonly client: DynamoDbClientContract;
  private readonly tableName: string;

  constructor(dynamoDbClient: DynamoDbClient, tableName?: string) {
    this.client = dynamoDbClient as unknown as DynamoDbClientContract;
    this.tableName = tableName ?? this.resolveDefaultTableName();
  }

  async create(product: Product): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(product: Product): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private buildProductKey(id: string): DynamoProductKey {
    throw new Error('TODO(reto): buildProductKey');
  }

  private toItem(product: Product): Record<string, unknown> {
    throw new Error('TODO(reto): toItem');
  }

  private toNameLockItem(product: Product): Record<string, unknown> {
    throw new Error('TODO(reto): toNameLockItem');
  }

  private toProduct(item: Record<string, unknown>): Product | null {
    throw new Error('TODO(reto): toProduct');
  }

  private extractProductIdFromPartitionKey(value: unknown): string | undefined {
    throw new Error('TODO(reto): extractProductIdFromPartitionKey');
  }

  private normalizeName(name: string): string {
    throw new Error('TODO(reto): normalizeName');
  }

  private translateWriteFailure(
    error: unknown,
    operation: 'create' | 'update' | 'delete',
    productId: string,
  ): ProductDomainError {
    throw new Error('TODO(reto): translateWriteFailure');
  }

  private isConditionalFailure(error: unknown): boolean {
    throw new Error('TODO(reto): isConditionalFailure');
  }

  private resolveDefaultTableName(): string {
    const configured =
      process.env.DYNAMODB_TABLE_NAME ?? process.env.PRODUCTS_TABLE_NAME;

    if (configured !== undefined && configured.trim().length > 0) {
      return configured.trim();
    }

    return DEFAULT_TABLE_NAME;
  }
}

// === ARCHIVO: src/application/use-cases/get-product.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, createProductSnapshot } from '../../domain/models/product';
import {
  ProductNotFoundError,
  ProductValidationError,
} from '../../domain/errors/product.errors';
import { ProductRepository } from '../../domain/ports/product.repository';
import { GetProductUseCase } from '../../domain/ports/get-product.use-case';

/**
 * Caso de uso de consulta de productos.
 *
 * La ausencia de un producto se expresa como error de dominio para que los
 * adaptadores de entrada puedan traducirla a una respuesta HTTP 404. Los
 * fallos del repositorio, en cambio, se propagan sin convertirlos en ausencia.
 */
export class GetProductService implements GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async findById(id: string): Promise<Product> {
    throw new Error('TODO(reto): findById');
  }

  private assertValidId(id: string): void {
    throw new Error('TODO(reto): assertValidId');
  }
}

// === ARCHIVO: src/application/use-cases/update-product.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, createProductSnapshot } from '../../domain/models/product';
import {
  UpdateProductInput,
  hasAtLeastOneUpdatableField,
} from '../../domain/models/update-product.input';
import {
  ProductNotFoundError,
  ProductValidationError,
} from '../../domain/errors/product.errors';
import { ProductRepository } from '../../domain/ports/product.repository';
import { UpdateProductUseCase } from '../../domain/ports/update-product.use-case';

/**
 * Caso de uso de actualización de productos.
 *
 * El identificador se recibe por separado y siempre se toma del producto
 * existente. Los atributos omitidos se conservan y nunca se modifica el
 * objeto de entrada recibido desde el adaptador HTTP.
 */
export class UpdateProductService implements UpdateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async update(id: string, changes: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  private assertValidId(id: string): void {
    throw new Error('TODO(reto): assertValidId');
  }

  private assertValidChanges(changes: UpdateProductInput): void {
    throw new Error('TODO(reto): assertValidChanges');
  }

  private merge(
    existingProduct: Product,
    changes: UpdateProductInput,
  ): Product {
    throw new Error('TODO(reto): merge');
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/product-maintenance.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';
import { Product } from '../../../domain/models/product';
import {
  UpdateProductInput,
  isUpdateProductInput,
} from '../../../domain/models/update-product.input';
import {
  ProductDomainError,
  ProductNotFoundError,
  ProductValidationError,
} from '../../../domain/errors/product.errors';
import { GetProductUseCase } from '../../../domain/ports/get-product.use-case';
import { UpdateProductUseCase } from '../../../domain/ports/update-product.use-case';

interface ErrorResponseBody {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

/**
 * Adaptador HTTP para las operaciones de consulta y actualización.
 * No contiene reglas de negocio ni accede directamente a persistencia.
 */
export class ProductMaintenanceController {
  constructor(
    private readonly getProductUseCase: GetProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
  ) {}

  async get(request: Request, response: Response): Promise<void> {
    throw new Error('TODO(reto): get');
  }

  async update(request: Request, response: Response): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private extractProductId(request: Request): string {
    throw new Error('TODO(reto): extractProductId');
  }

  private toUpdateProductInput(body: unknown): UpdateProductInput {
    throw new Error('TODO(reto): toUpdateProductInput');
  }

  private respondWithError(response: Response, error: unknown): void {
    throw new Error('TODO(reto): respondWithError');
  }

  private sendError(
    response: Response,
    statusCode: number,
    code: string,
    message: string,
    details?: Record<string, unknown>,
  ): void {
    throw new Error('TODO(reto): sendError');
  }
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import type { Request, Response } from 'express';
import { CreateProductService } from '../application/use-cases/create-product.service';
import { ProductCreationController } from '../infrastructure/http/controllers/product-creation.controller';
import {
  DynamoGetInput,
  DynamoProductRepository,
  DynamoTransactWriteInput,
} from '../infrastructure/persistence/dynamodb/dynamo-product.repository';
import { DynamoDbClient } from '../infrastructure/persistence/dynamodb/dynamo-db.client';
import { CreateProductUseCase } from '../domain/ports/create-product.use-case';
import { ProductRepository } from '../domain/ports/product.repository';
import {
  ProductConflictError,
  ProductNotFoundError,
  ProductPersistenceUnavailableError,
  ProductValidationError,
} from '../domain/errors/product.errors';
import { CreateProductInput } from '../domain/models/create-product.input';
import { Product } from '../domain/models/product';

const VALID_INPUT: CreateProductInput = {
  id: 'prod-1',
  name: 'Teclado',
  price: 120000,
  description: 'Teclado mecánico',
  category: 'perifericos',
};

interface RawDynamoClient {
  get: jest.Mock;
  put: jest.Mock;
  delete: jest.Mock;
  transactWrite: jest.Mock;
}

function buildCreateRepository(
  implementation: (product: Product) => Promise<void> = async () => undefined,
): { repository: ProductRepository; create: jest.Mock } {
  const create = jest.fn(implementation);
  return {
    repository: { create } as unknown as ProductRepository,
    create,
  };
}

function buildUseCase(
  implementation: (input: CreateProductInput) => Promise<Product>,
): { useCase: CreateProductUseCase; create: jest.Mock } {
  const create = jest.fn(implementation);
  return {
    useCase: { create } as unknown as CreateProductUseCase,
    create,
  };
}

function buildResponse(): {
  status: jest.Mock;
  json: jest.Mock;
} {
  const response = {
    status: jest.fn(),
    json: jest.fn(),
  };
  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);
  return response;
}

function buildSuccessfulDynamoClient(): {
  client: DynamoDbClient;
  raw: RawDynamoClient;
} {
  const items = new Map<string, Record<string, unknown>>();

  const raw: RawDynamoClient = {
    get: jest.fn(async (input: DynamoGetInput) => {
      const key = `${input.key.PK}|${input.key.SK}`;
      const stored = items.get(key);
      return stored === undefined ? undefined : { ...stored };
    }),
    put: jest.fn(async () => undefined),
    delete: jest.fn(async () => undefined),
    transactWrite: jest.fn(async (input: DynamoTransactWriteInput) => {
      for (const entry of input.items) {
        const item = entry.put.item;
        const partitionKey = String(item.PK);
        if (partitionKey.startsWith('PRODUCT#')) {
          items.set(`${item.PK}|${item.SK}`, { ...item });
        }
      }
    }),
  };

  return {
    client: raw as unknown as DynamoDbClient,
    raw,
  };
}

function buildFailingDynamoClient(error: Error): {
  client: DynamoDbClient;
  raw: RawDynamoClient;
} {
  const raw: RawDynamoClient = {
    get: jest.fn(async () => {
      throw error;
    }),
    put: jest.fn(async () => {
      throw error;
    }),
    delete: jest.fn(async () => {
      throw error;
    }),
    transactWrite: jest.fn(async () => {
      throw error;
    }),
  };

  return {
    client: raw as unknown as DynamoDbClient,
    raw,
  };
}

function buildConditionalFailure(): Error {
  const error = new Error('The conditional request failed');
  error.name = 'ConditionalCheckFailedException';
  return error;
}

describe('f1 - creación de productos', () => {
  describe('CreateProductService', () => {
    it('Creación con datos válidos persiste una vez', async () => {
      const { repository, create } = buildCreateRepository();
      const service = new CreateProductService(repository);

      const result = await service.create(VALID_INPUT);

      expect(result).toEqual(VALID_INPUT);
      expect(create).toHaveBeenCalledTimes(1);
      expect(create).toHaveBeenCalledWith(VALID_INPUT);
    });

    it('Nombre vacío no llega al repositorio', async () => {
      const { repository, create } = buildCreateRepository();
      const service = new CreateProductService(repository);

      await expect(
        service.create({ ...VALID_INPUT, name: '   ' }),
      ).rejects.toBeInstanceOf(ProductValidationError);
      expect(create).not.toHaveBeenCalled();
    });

    it('Precio negativo no llega al repositorio', async () => {
      const { repository, create } = buildCreateRepository();
      const service = new CreateProductService(repository);

      await expect(
        service.create({ ...VALID_INPUT, price: -1 }),
      ).rejects.toBeInstanceOf(ProductValidationError);
      expect(create).not.toHaveBeenCalled();
    });

    it('Fallo del repositorio no confirma la creación', async () => {
      const { repository } = buildCreateRepository(async () => {
        throw new Error('DynamoDB no disponible');
      });
      const service = new CreateProductService(repository);

      await expect(service.create(VALID_INPUT)).rejects.toBeInstanceOf(
        ProductPersistenceUnavailableError,
      );
    });
  });

  describe('ProductCreationController', () => {
    it('POST válido responde 201', async () => {
      const product: Product = {
        id: VALID_INPUT.id,
        name: VALID_INPUT.name,
        price: VALID_INPUT.price,
        description: VALID_INPUT.description,
        category: VALID_INPUT.category,
      };
      const { useCase, create } = buildUseCase(async () => product);
      const controller = new ProductCreationController(useCase);
      const request = {
        body: {
          id: VALID_INPUT.id,
          name: VALID_INPUT.name,
          price: VALID_INPUT.price,
          description: VALID_INPUT.description,
          category: VALID_INPUT.category,
        },
      } as unknown as Request;
      const response = buildResponse();

      await controller.handle(request, response as unknown as Response);

      expect(create).toHaveBeenCalledWith(request.body);
      expect(response.status).toHaveBeenCalledWith(201);
      expect(response.json).toHaveBeenCalledWith(product);
    });

    it('POST inválido responde 400', async () => {
      const { useCase } = buildUseCase(async () => {
        throw new ProductValidationError(
          'El nombre del producto es obligatorio.',
        );
      });
      const controller = new ProductCreationController(useCase);
      const request = {
        body: { id: 'prod-1', name: '   ', price: 120000 },
      } as unknown as Request;
      const response = buildResponse();

      await controller.handle(request, response as unknown as Response);

      expect(response.status).toHaveBeenCalledWith(400);
      expect(response.json).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'VALIDATION_ERROR' }),
      );
    });

    it('Creación duplicada responde 409', async () => {
      const { useCase } = buildUseCase(async () => {
        throw new ProductConflictError(
          'Ya existe un producto con ese identificador.',
        );
      });
      const controller = new ProductCreationController(useCase);
      const request = {
        body: { id: 'prod-1', name: 'Teclado', price: 120000 },
      } as unknown as Request;
      const response = buildResponse();

      await controller.handle(request, response as unknown as Response);

      expect(response.status).toHaveBeenCalledWith(409);
      expect(response.json).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'PRODUCT_CONFLICT' }),
      );
    });
  });

  describe('DynamoProductRepository', () => {
    const product: Product = {
      id: 'prod-1',
      name: 'Teclado',
      price: 120000,
      description: 'Teclado mecánico',
      category: 'perifericos',
    };

    it('Producto se persiste y recupera sin perder atributos', async () => {
      const { client, raw } = buildSuccessfulDynamoClient();
      const repository = new DynamoProductRepository(client, 'products-test');

      await repository.create(product);
      const found = await repository.findById(product.id);

      expect(found).toEqual(product);
      expect(raw.transactWrite).toHaveBeenCalledTimes(1);
      expect(raw.get).toHaveBeenCalledWith({
        tableName: 'products-test',
        key: { PK: 'PRODUCT#prod-1', SK: 'METADATA' },
      });

      const writeInput = raw.transactWrite.mock
        .calls[0][0] as DynamoTransactWriteInput;
      const productWrite = writeInput.items.find((entry) =>
        String(entry.put.item.PK).startsWith('PRODUCT#'),
      );

      expect(productWrite).toBeDefined();
      expect(productWrite?.put.item).toMatchObject({
        id: product.id,
        name: product.name,
        price: product.price,
        description: product.description,
        category: product.category,
      });
    });

    it('Creación duplicada no sobrescribe el producto', async () => {
      const { client, raw } = buildFailingDynamoClient(
        buildConditionalFailure(),
      );
      const repository = new DynamoProductRepository(client, 'products-test');

      await expect(repository.create(product)).rejects.toBeInstanceOf(
        ProductConflictError,
      );

      const writeInput = raw.transactWrite.mock
        .calls[0][0] as DynamoTransactWriteInput;
      expect(writeInput.items.length).toBeGreaterThan(0);
      for (const entry of writeInput.items) {
        expect(typeof entry.put.conditionExpression).toBe('string');
        expect(entry.put.conditionExpression).not.toHaveLength(0);
      }
    });

    it('Actualización o borrado ausente se distingue del éxito', async () => {
      const { client } = buildFailingDynamoClient(buildConditionalFailure());
      const repository = new DynamoProductRepository(client, 'products-test');

      await expect(repository.update(product)).rejects.toBeInstanceOf(
        ProductNotFoundError,
      );
      await expect(repository.delete(product.id)).rejects.toBeInstanceOf(
        ProductNotFoundError,
      );
    });

    it('Fallo del cliente se traduce en error de repositorio', async () => {
      const { client } = buildFailingDynamoClient(
        new Error('connect ECONNREFUSED'),
      );
      const repository = new DynamoProductRepository(client, 'products-test');

      await expect(repository.create(product)).rejects.toBeInstanceOf(
        ProductPersistenceUnavailableError,
      );
      await expect(repository.findById(product.id)).rejects.toBeInstanceOf(
        ProductPersistenceUnavailableError,
      );
      await expect(repository.update(product)).rejects.toBeInstanceOf(
        ProductPersistenceUnavailableError,
      );
      await expect(repository.delete(product.id)).rejects.toBeInstanceOf(
        ProductPersistenceUnavailableError,
      );
    });
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import { Request, Response } from 'express';
import { Product } from '../domain/models/product';
import {
  ProductNotFoundError,
  ProductValidationError,
} from '../domain/errors/product.errors';
import { ProductRepository } from '../domain/ports/product.repository';
import { GetProductUseCase } from '../domain/ports/get-product.use-case';
import { UpdateProductUseCase } from '../domain/ports/update-product.use-case';
import { GetProductService } from '../application/use-cases/get-product.service';
import { UpdateProductService } from '../application/use-cases/update-product.service';
import { ProductMaintenanceController } from '../infrastructure/http/controllers/product-maintenance.controller';

interface MockHttpResponse {
  status: jest.Mock;
  json: jest.Mock;
}

function createProductRepositoryDouble(): jest.Mocked<ProductRepository> {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

function createHttpResponseDouble(): MockHttpResponse {
  const response: MockHttpResponse = {
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return response;
}

function createRequestDouble(
  productId: string,
  body: Record<string, unknown> = {},
): Request {
  return {
    params: { id: productId },
    body,
  } as unknown as Request;
}

describe('Consulta de productos y distinción entre ausencia y fallo de dependencia', () => {
  const storedProduct: Product = {
    id: 'product-1',
    name: 'Teclado inalámbrico',
    price: 120000,
    description: 'Teclado compacto',
    category: 'accesorios',
  };

  it('Consulta devuelve un producto existente', async () => {
    const repository = createProductRepositoryDouble();
    repository.findById.mockResolvedValue(storedProduct);
    const service = new GetProductService(repository);

    const result = await service.findById('product-1');

    expect(repository.findById).toHaveBeenCalledWith('product-1');
    expect(result).toEqual(storedProduct);
  });

  it('Consulta de producto inexistente informa ausencia', async () => {
    const repository = createProductRepositoryDouble();
    repository.findById.mockResolvedValue(null);
    const service = new GetProductService(repository);

    await expect(service.findById('missing-product')).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
    await expect(service.findById('missing-product')).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('Fallo de lectura no se convierte en ausencia', async () => {
    const repository = createProductRepositoryDouble();
    const dependencyFailure = new Error('DynamoDB no está disponible');
    repository.findById.mockRejectedValue(dependencyFailure);
    const service = new GetProductService(repository);

    await expect(service.findById('product-1')).rejects.toBe(
      dependencyFailure,
    );
  });
});

describe('Validación de cambios, preservación de identidad y actualización consistente', () => {
  const existingProduct: Product = {
    id: 'product-1',
    name: 'Teclado inalámbrico',
    price: 120000,
    description: 'Teclado compacto',
    category: 'accesorios',
  };

  it('Actualización válida conserva el identificador', async () => {
    const repository = createProductRepositoryDouble();
    repository.findById.mockResolvedValue(existingProduct);
    repository.update.mockResolvedValue(undefined);
    const service = new UpdateProductService(repository);

    const result = await service.update('product-1', {
      name: 'Teclado mecánico',
      price: 185000,
    });

    expect(result).toEqual({
      id: 'product-1',
      name: 'Teclado mecánico',
      price: 185000,
      description: 'Teclado compacto',
      category: 'accesorios',
    });
    expect(repository.update).toHaveBeenCalledTimes(1);
    expect(repository.update).toHaveBeenCalledWith(result);
  });

  it('Cambios inválidos no se persisten', async () => {
    const repository = createProductRepositoryDouble();
    const service = new UpdateProductService(repository);
    const invalidChanges = [
      {},
      { name: '   ' },
      { price: -1000 },
      { price: 0 },
      { price: Number.NaN },
    ];

    for (const changes of invalidChanges) {
      await expect(service.update('product-1', changes)).rejects.toBeInstanceOf(
        ProductValidationError,
      );
    }

    expect(repository.findById).not.toHaveBeenCalled();
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('Producto ausente no se actualiza', async () => {
    const repository = createProductRepositoryDouble();
    repository.findById.mockResolvedValue(null);
    const service = new UpdateProductService(repository);

    await expect(
      service.update('missing-product', { name: 'Nuevo nombre' }),
    ).rejects.toBeInstanceOf(ProductNotFoundError);
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('Fallo de persistencia no devuelve producto actualizado', async () => {
    const repository = createProductRepositoryDouble();
    const dependencyFailure = new Error('No se pudo escribir en DynamoDB');
    repository.findById.mockResolvedValue(existingProduct);
    repository.update.mockRejectedValue(dependencyFailure);
    const service = new UpdateProductService(repository);

    await expect(
      service.update('product-1', { price: 150000 }),
    ).rejects.toBe(dependencyFailure);
  });
});

describe('Exposición de consulta y actualización con Express y traducción de resultados HTTP', () => {
  const product: Product = {
    id: 'product-1',
    name: 'Teclado inalámbrico',
    price: 120000,
    description: 'Teclado compacto',
    category: 'accesorios',
  };

  function createController() {
    const getProductUseCase: jest.Mocked<GetProductUseCase> = {
      findById: jest.fn(),
    };
    const updateProductUseCase: jest.Mocked<UpdateProductUseCase> = {
      update: jest.fn(),
    };
    const controller = new ProductMaintenanceController(
      getProductUseCase,
      updateProductUseCase,
    );

    return { controller, getProductUseCase, updateProductUseCase };
  }

  it('GET existente responde 200', async () => {
    const { controller, getProductUseCase } = createController();
    getProductUseCase.findById.mockResolvedValue(product);
    const request = createRequestDouble('product-1');
    const response = createHttpResponseDouble();

    await controller.get(request, response as unknown as Response);

    expect(getProductUseCase.findById).toHaveBeenCalledWith('product-1');
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith(product);
  });

  it('GET inexistente responde 404', async () => {
    const { controller, getProductUseCase } = createController();
    getProductUseCase.findById.mockRejectedValue(
      new ProductNotFoundError('missing-product'),
    );
    const request = createRequestDouble('missing-product');
    const response = createHttpResponseDouble();

    await controller.get(request, response as unknown as Response);

    expect(response.status).toHaveBeenCalledWith(404);
    const responseBody = response.json.mock.calls[0][0];
    expect(responseBody).toEqual(
      expect.objectContaining({
        code: expect.any(String),
        message: expect.any(String),
      }),
    );
    expect(responseBody).not.toHaveProperty('id');
  });

  it('PUT válido responde 200', async () => {
    const { controller, updateProductUseCase } = createController();
    const updatedProduct: Product = {
      ...product,
      name: 'Teclado mecánico',
      price: 185000,
    };
    updateProductUseCase.update.mockResolvedValue(updatedProduct);
    const request = createRequestDouble('product-1', {
      name: 'Teclado mecánico',
      price: 185000,
    });
    const response = createHttpResponseDouble();

    await controller.update(request, response as unknown as Response);

    expect(updateProductUseCase.update).toHaveBeenCalledWith('product-1', {
      name: 'Teclado mecánico',
      price: 185000,
    });
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith(updatedProduct);
  });

  it('PUT inválido responde 400', async () => {
    const { controller, updateProductUseCase } = createController();
    updateProductUseCase.update.mockRejectedValue(
      new ProductValidationError('El precio debe ser mayor que cero.', {
        field: 'price',
      }),
    );
    const request = createRequestDouble('product-1', { price: -1 });
    const response = createHttpResponseDouble();

    await controller.update(request, response as unknown as Response);

    expect(response.status).toHaveBeenCalledWith(400);
    const responseBody = response.json.mock.calls[0][0];
    expect(responseBody).toEqual(
      expect.objectContaining({
        code: expect.any(String),
        message: expect.any(String),
      }),
    );
    expect(responseBody).not.toHaveProperty('id');
  });

  it('PUT de producto inexistente responde 404', async () => {
    const { controller, updateProductUseCase } = createController();
    updateProductUseCase.update.mockRejectedValue(
      new ProductNotFoundError('missing-product'),
    );
    const request = createRequestDouble('missing-product', {
      name: 'Nombre válido',
    });
    const response = createHttpResponseDouble();

    await controller.update(request, response as unknown as Response);

    expect(response.status).toHaveBeenCalledWith(404);
    const responseBody = response.json.mock.calls[0][0];
    expect(responseBody).not.toHaveProperty('id');
  });
});

// === ARCHIVO: src/domain/ports/product.repository.ts ===
import { Product } from '../models/product';

/**
 * Resultado de una operación de escritura condicionada.
 *
 * - `created` / `updated` / `deleted`: la condición se cumplió y el cambio
 *   quedó persistido.
 * - `already_exists`: la escritura se condicionó a ausencia y ya existía un
 *   producto (o un bloqueo de nombre) equivalente.
 * - `not_found`: la escritura se condicionó a existencia y el producto no
 *   estaba presente, por lo que no se modificó ningún ítem.
 *
 * Los fallos de dependencia (red, throttling, credenciales, tabla ausente)
 * NO se representan como resultado: se propagan como excepción tipada para
 * que la ausencia nunca se confunda con una caída de la persistencia.
 */
export type ProductWriteOutcome =
  | 'created'
  | 'updated'
  | 'deleted'
  | 'already_exists'
  | 'not_found';

/**
 * Puerto de persistencia de productos.
 *
 * Es el único contrato que los casos de uso conocen para consultar y
 * modificar productos. Vive en el dominio: la interfaz la define esta capa
 * y la implementación concreta (DynamoDB) pertenece a infraestructura.
 * Ningún método recibe ni devuelve objetos de Express, AWS SDK o de la capa
 * HTTP.
 */
export interface ProductRepository {
  /**
   * Persiste un producto nuevo impidiendo duplicados de identificador o de
   * nombre. La operación debe ser atómica: si la condición falla no queda
   * ningún ítem parcial escrito.
   */
  create(product: Product): Promise<void>;

  /**
   * Recupera un producto por su identificador.
   * Devuelve `null` únicamente cuando el ítem no existe; cualquier fallo del
   * medio de persistencia se propaga como excepción y no como ausencia.
   */
  findById(id: string): Promise<Product | null>;

  /**
   * Persiste la versión completa de un producto existente conservando su
   * identidad y aplicando las condiciones de unicidad de nombre. Si el
   * producto no existe, informa la ausencia mediante la excepción de
   * dominio correspondiente; nunca reporta una escritura exitosa vacía.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina el producto y sus bloqueos asociados. Si el identificador no
   * existe, informa la ausencia sin considerarla un borrado exitoso.
   */
  delete(id: string): Promise<void>;
}

/**
 * Nombre del puerto para composición de dependencias sin acoplar el dominio
 * a un contenedor de inyección concreto.
 */
export const PRODUCT_REPOSITORY = 'ProductRepository';

// === ARCHIVO: src/domain/ports/create-product.use-case.ts ===
import { CreateProductInput } from '../models/create-product.input';
import { Product } from '../models/product';

/**
 * Puerto de entrada para el registro de productos.
 *
 * Los adaptadores (por ejemplo el controlador HTTP) dependen de este
 * contrato y no de la clase concreta del caso de uso. La implementación
 * valida las reglas de negocio antes de solicitar la persistencia y
 * propaga los conflictos de identificador o nombre sin devolver una
 * creación exitosa.
 */
export interface CreateProductUseCase {
  /**
   * Valida la entrada, construye el producto y lo persiste exactamente una
   * vez cuando es válida. Devuelve la representación creada del producto.
   *
   * Errores esperados del contrato:
   * - validación de identificador, nombre o precio inválido;
   * - conflicto por identificador o nombre ya existente;
   * - indisponibilidad del medio de persistencia.
   */
  create(input: CreateProductInput): Promise<Product>;
}

/**
 * Nombre del puerto para composición de dependencias sin acoplar el dominio
 * a un contenedor de inyección concreto.
 */
export const CREATE_PRODUCT_USE_CASE = 'CreateProductUseCase';

// === ARCHIVO: src/domain/ports/get-product.use-case.ts ===
import { Product } from '../models/product';

/**
 * Puerto de entrada para consultar un producto por su identificador.
 *
 * Los adaptadores de entrada dependen de este contrato y los casos de uso lo
 * implementan. La consulta devuelve el producto cuando existe; la ausencia se
 * comunica mediante el error de dominio correspondiente, sin exponer detalles
 * de la persistencia.
 */
export interface GetProductUseCase {
  findById(id: string): Promise<Product>;
}

// === ARCHIVO: src/domain/ports/update-product.use-case.ts ===
import { Product } from '../models/product';
import { UpdateProductInput } from '../models/update-product.input';

/**
 * Puerto de entrada del caso de uso de actualización de productos.
 *
 * El adaptador HTTP depende de este contrato y nunca de la clase concreta
 * del servicio de aplicación. El identificador viaja por separado porque lo
 * aporta la ruta y la actualización no puede modificarlo.
 */
export interface UpdateProductUseCase {
  /**
   * Actualiza los campos provistos de un producto existente.
   *
   * Reglas que debe garantizar cualquier implementación: exigir al menos un
   * campo modificable, validar nombre y precio cuando estén presentes,
   * conservar los atributos omitidos y distinguir la ausencia del producto
   * de un fallo de la dependencia de persistencia.
   *
   * @param id identificador del producto tomado de la ruta.
   * @param changes campos modificables de la actualización.
   * @returns el producto resultante luego de persistir los cambios.
   */
  update(id: string, changes: UpdateProductInput): Promise<Product>;
}

// === ARCHIVO: src/domain/ports/delete-product.use-case.ts ===
/**
 * Puerto de entrada del caso de uso de eliminación de productos.
 *
 * La operación no devuelve contenido: el adaptador HTTP responde 204 cuando
 * la promesa se resuelve y traduce la ausencia del producto a una respuesta
 * 404. El puerto se mantiene libre de Express y de DynamoDB.
 */
export interface DeleteProductUseCase {
  /**
   * Elimina un producto existente por identificador.
   *
   * Reglas que debe garantizar cualquier implementación: validar que el
   * identificador no esté vacío, delegar el borrado condicionado en el puerto
   * de persistencia y propagar tanto la ausencia del producto como los fallos
   * de la dependencia sin convertirlos en eliminaciones exitosas.
   *
   * @param id identificador del producto tomado de la ruta.
   */
  delete(id: string): Promise<void>;
}

// === ARCHIVO: src/application/use-cases/delete-product.service.ts ===
import { DeleteProductUseCase } from '../../domain/ports/delete-product.use-case';
import { GetProductUseCase } from '../../domain/ports/get-product.use-case';
import { ProductRepository } from '../../domain/ports/product.repository';
import { GetProductService } from './get-product.service';

/**
 * Orquesta la eliminación de productos sin conocer detalles de HTTP ni de
 * DynamoDB. La validación del identificador y la verificación de existencia
 * se delegan en la pieza de consulta, que es su dueña: así la regla vive en un
 * único lugar. Los fallos del repositorio se propagan sin convertirse en
 * eliminaciones exitosas.
 */
export class DeleteProductService implements DeleteProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly getProductUseCase: GetProductUseCase = new GetProductService(
      productRepository,
    ),
  ) {}

  async delete(id: string): Promise<void> {
    // Lanza ProductValidationError o ProductNotFoundError si no procede borrar.
    await this.getProductUseCase.findById(id);

    await this.productRepository.delete(id);
  }
}

// === ARCHIVO: src/infrastructure/persistence/dynamodb/dynamo-db.client.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  TransactWriteCommand,
  type DeleteCommandInput,
  type GetCommandInput,
  type PutCommandInput,
  type TransactWriteCommandInput,
} from '@aws-sdk/lib-dynamodb';

import * as EnvironmentConfig from '../../../config/environment';
import type {
  DynamoDbClientContract,
  DynamoDeleteInput,
  DynamoGetInput,
  DynamoProductKey,
  DynamoPutInput,
  DynamoTransactWriteInput,
} from './dynamo-product.repository';

const DEFAULT_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'products';
const LOCAL_ACCESS_KEY_ID = 'local';
const LOCAL_SECRET_ACCESS_KEY = 'local';

export interface DynamoDbClientSettings {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
  readonly isLocalEndpoint: boolean;
}

interface AwsCredentials {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly sessionToken?: string;
}

type EnvironmentRecord = Record<string, unknown>;

function isRecord(value: unknown): value is EnvironmentRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }

  return undefined;
}

function readBoolean(...values: unknown[]): boolean | undefined {
  for (const value of values) {
    if (typeof value === 'boolean') {
      return value;
    }

    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();

      if (normalized === 'true' || normalized === '1') {
        return true;
      }

      if (normalized === 'false' || normalized === '0') {
        return false;
      }
    }
  }

  return undefined;
}

function isLocalEndpoint(endpoint: string): boolean {
  const normalized = endpoint.trim().toLowerCase();

  try {
    const hostname = new URL(normalized).hostname;

    return (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname === '[::1]' ||
      hostname === 'host.docker.internal' ||
      hostname === 'dynamodb' ||
      hostname === 'dynamodb-local' ||
      hostname.endsWith('.localhost') ||
      hostname.includes('localstack')
    );
  } catch {
    return (
      normalized.includes('localhost') ||
      normalized.includes('127.0.0.1') ||
      normalized.includes('dynamodb-local') ||
      normalized.includes('localstack')
    );
  }
}

/**
 * Environment puede publicarse como clase, fábrica u objeto de configuración.
 * Se resuelve sin exigir una forma concreta para mantener este adaptador
 * desacoplado de la implementación de src/config/environment.ts.
 */
function invokeEnvironmentFactory(candidate: unknown): unknown {
  if (candidate === null || candidate === undefined) {
    return undefined;
  }

  if (typeof candidate !== 'object' && typeof candidate !== 'function') {
    return undefined;
  }

  const container = candidate as unknown as EnvironmentRecord;
  const factoryNames = ['load', 'from', 'create', 'getInstance', 'getConfig'];

  for (const factoryName of factoryNames) {
    const factory = container[factoryName];

    if (typeof factory !== 'function') {
      continue;
    }

    try {
      const loaded = (
        factory as (source?: NodeJS.ProcessEnv) => unknown
      ).call(candidate, process.env);

      if (loaded !== undefined) {
        return loaded;
      }
    } catch {
      // Si una fábrica no aplica, se intenta la siguiente forma de exposición.
    }
  }

  if (typeof candidate === 'function') {
    try {
      const loaded = (
        candidate as (source?: NodeJS.ProcessEnv) => unknown
      )(process.env);

      if (loaded !== undefined) {
        return loaded;
      }
    } catch {
      // Una clase con constructor privado no puede invocarse como función.
    }
  }

  if (typeof candidate === 'object') {
    const propertyNames = [
      'current',
      'instance',
      'config',
      'values',
      'environment',
      'settings',
    ];

    for (const propertyName of propertyNames) {
      const property = container[propertyName];

      if (property !== undefined && typeof property !== 'function') {
        return property;
      }
    }

    return candidate;
  }

  return undefined;
}

function loadExportedEnvironment(): unknown {
  const moduleExports = EnvironmentConfig as unknown as EnvironmentRecord;
  const environmentExport = invokeEnvironmentFactory(
    moduleExports.Environment,
  );

  if (environmentExport !== undefined) {
    return environmentExport;
  }

  for (const exportName of [
    'loadEnvironment',
    'createEnvironment',
    'getEnvironment',
  ]) {
    const factory = moduleExports[exportName];

    if (typeof factory !== 'function') {
      continue;
    }

    try {
      const loaded = (
        factory as (source?: NodeJS.ProcessEnv) => unknown
      )(process.env);

      if (loaded !== undefined) {
        return loaded;
      }
    } catch {
      // La configuración directa de process.env sigue disponible como respaldo.
    }
  }

  return undefined;
}

function unwrapEnvironment(value: unknown): unknown {
  let current = value;
  const visited = new Set<unknown>();

  while (isRecord(current) && !visited.has(current)) {
    visited.add(current);

    if (
      current.dynamodb !== undefined ||
      current.dynamoDb !== undefined ||
      current.dynamoDB !== undefined
    ) {
      break;
    }

    const nested =
      current.config ?? current.environment ?? current.settings ?? current.app;

    if (!isRecord(nested)) {
      break;
    }

    current = nested;
  }

  return current;
}

function resolveSettings(environment?: unknown): DynamoDbClientSettings {
  const source =
    environment !== undefined ? environment : loadExportedEnvironment();
  const unwrapped = unwrapEnvironment(source);
  const root = isRecord(unwrapped) ? unwrapped : {};
  const nestedCandidate = root.dynamodb ?? root.dynamoDb ?? root.dynamoDB;
  const dynamodb = isRecord(nestedCandidate) ? nestedCandidate : {};

  const nodeEnv =
    readString(root.nodeEnv, process.env.NODE_ENV) ?? 'development';
  const endpoint = readString(
    dynamodb.endpoint,
    root.endpoint,
    process.env.DYNAMODB_ENDPOINT,
    process.env.AWS_ENDPOINT_URL_DYNAMODB,
    process.env.AWS_ENDPOINT_URL,
  );
  const explicitLocal = readBoolean(
    dynamodb.isLocalEndpoint,
    root.isLocalEndpoint,
    process.env.DYNAMODB_LOCAL,
  );
  const isLocal =
    explicitLocal ??
    (endpoint !== undefined &&
      (isLocalEndpoint(endpoint) || nodeEnv === 'local'));
  const region =
    readString(
      dynamodb.region,
      root.awsRegion,
      root.region,
      process.env.AWS_REGION,
      process.env.AWS_DEFAULT_REGION,
    ) ?? DEFAULT_REGION;
  const tableName =
    readString(
      dynamodb.tableName,
      root.tableName,
      process.env.DYNAMODB_TABLE_NAME,
      process.env.PRODUCTS_TABLE_NAME,
    ) ?? DEFAULT_TABLE_NAME;

  return {
    region,
    tableName,
    endpoint,
    isLocalEndpoint: isLocal,
  };
}

function resolveCredentials(
  settings: DynamoDbClientSettings,
): AwsCredentials | undefined {
  const accessKeyId = readString(
    process.env.DYNAMODB_ACCESS_KEY_ID,
    process.env.AWS_ACCESS_KEY_ID,
  );
  const secretAccessKey = readString(
    process.env.DYNAMODB_SECRET_ACCESS_KEY,
    process.env.AWS_SECRET_ACCESS_KEY,
  );
  const sessionToken = readString(
    process.env.DYNAMODB_SESSION_TOKEN,
    process.env.AWS_SESSION_TOKEN,
  );

  if (accessKeyId !== undefined && secretAccessKey !== undefined) {
    return sessionToken !== undefined
      ? { accessKeyId, secretAccessKey, sessionToken }
      : { accessKeyId, secretAccessKey };
  }

  // DynamoDB local exige credenciales sintácticamente válidas, pero no las
  // verifica. En AWS real se omite este bloque y actúa la cadena del SDK.
  if (settings.isLocalEndpoint) {
    return {
      accessKeyId: LOCAL_ACCESS_KEY_ID,
      secretAccessKey: LOCAL_SECRET_ACCESS_KEY,
    };
  }

  return undefined;
}

function createDocumentClient(
  settings: DynamoDbClientSettings,
): DynamoDBDocumentClient {
  const config: DynamoDBClientConfig = {
    region: settings.region,
    maxAttempts: 3,
  };

  if (settings.endpoint !== undefined) {
    config.endpoint = settings.endpoint;
  }

  const credentials = resolveCredentials(settings);

  if (credentials !== undefined) {
    config.credentials = credentials;
  }

  const client = new DynamoDBClient(config);

  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/**
 * Adaptador de bajo nivel sobre DynamoDBDocumentClient. Es el único lugar del
 * proyecto que ejecuta comandos del SDK de AWS; el repositorio lo consume a
 * través del contrato DynamoDbClientContract.
 */
export class DynamoDbClient implements DynamoDbClientContract {
  readonly settings: DynamoDbClientSettings;
  readonly documentClient: DynamoDBDocumentClient;

  constructor(environment?: unknown) {
    this.settings = resolveSettings(environment);

    // Construir el cliente no abre sockets ni consulta credenciales de forma
    // bloqueante: la aplicación puede arrancar aunque DynamoDB no esté listo.
    this.documentClient = createDocumentClient(this.settings);
  }

  get tableName(): string {
    return this.settings.tableName;
  }

  async get(
    input: DynamoGetInput,
  ): Promise<Record<string, unknown> | undefined> {
    throw new Error('TODO(reto): get');
  }

  async put(input: DynamoPutInput): Promise<void> {
    const commandInput = this.buildPutCommandInput(input);

    // No se captura el error: el repositorio necesita distinguir una condición
    // fallida de una indisponibilidad del servicio.
    await this.documentClient.send(new PutCommand(commandInput));
  }

  async delete(input: DynamoDeleteInput): Promise<void> {
    const commandInput: DeleteCommandInput = {
      TableName: input.tableName,
      Key: this.toKey(input.key) as DeleteCommandInput['Key'],
    };

    if (input.conditionExpression !== undefined) {
      commandInput.ConditionExpression = input.conditionExpression;
    }

    await this.documentClient.send(new DeleteCommand(commandInput));
  }

  async transactWrite(input: DynamoTransactWriteInput): Promise<void> {
    const commandInput = {
      TransactItems: input.items.map(({ put }) => ({
        Put: this.buildPutCommandInput(put),
      })),
    } as unknown as TransactWriteCommandInput;

    await this.documentClient.send(new TransactWriteCommand(commandInput));
  }

  private toKey(key: DynamoProductKey): Record<string, string> {
    return {
      PK: key.PK,
      SK: key.SK,
    };
  }

  private buildPutCommandInput(input: DynamoPutInput): PutCommandInput {
    const commandInput: PutCommandInput = {
      TableName: input.tableName,
      Item: input.item as PutCommandInput['Item'],
    };

    if (input.conditionExpression !== undefined) {
      commandInput.ConditionExpression = input.conditionExpression;
    }

    if (input.expressionAttributeValues !== undefined) {
      commandInput.ExpressionAttributeValues =
        input.expressionAttributeValues as PutCommandInput['ExpressionAttributeValues'];
    }

    return commandInput;
  }
}

export function createDynamoDbClient(environment?: unknown): DynamoDbClient {
  return new DynamoDbClient(environment);
}

export default DynamoDbClient;

// === ARCHIVO: src/infrastructure/http/controllers/product-deletion.controller.ts ===
import type { Request, Response } from 'express';

import { ProductValidationError } from '../../../domain/errors/product.errors';
import type { DeleteProductUseCase } from '../../../domain/ports/delete-product.use-case';

/**
 * Adapta la operación DELETE /products/:id al caso de uso de eliminación.
 * Este controlador solo extrae el identificador de la ruta y traduce la
 * respuesta HTTP de éxito. Los errores de dominio no se formatean aquí: se
 * dejan propagar al manejador global de errores, que es el único responsable
 * de convertirlos en códigos HTTP y cuerpos de error.
 */
export class ProductDeletionController {
  constructor(
    private readonly deleteProductUseCase: DeleteProductUseCase,
  ) {}

  async delete(request: Request, response: Response): Promise<void> {
    const productId = this.extractProductId(request);

    await this.deleteProductUseCase.delete(productId);

    response.status(204).end();
  }

  private extractProductId(request: Request): string {
    const productId = request.params?.id;

    if (typeof productId !== 'string' || productId.trim().length === 0) {
      throw new ProductValidationError(
        'El identificador del producto es obligatorio para eliminarlo.',
        { field: 'id' },
      );
    }

    return productId;
  }
}

// === ARCHIVO: src/infrastructure/http/routes/product.routes.ts ===
import { Router } from 'express';
import type {
  NextFunction,
  Request,
  RequestHandler,
  Response,
} from 'express';

import type { DeleteProductUseCase } from '../../../domain/ports/delete-product.use-case';
import { ProductCreationController } from '../controllers/product-creation.controller';
import { ProductDeletionController } from '../controllers/product-deletion.controller';
import { ProductMaintenanceController } from '../controllers/product-maintenance.controller';

export const PRODUCT_ROUTES_BASE_PATH = '/products';

export type ProductDeletionAdapter =
  | ProductDeletionController
  | DeleteProductUseCase;

/**
 * Forma de dependencias admitida por la factoría para facilitar la
 * composición desde la raíz de la aplicación sin acoplar Express al dominio.
 */
export interface ProductRouteDependencies {
  readonly productCreationController?: ProductCreationController;
  readonly creationController?: ProductCreationController;
  readonly createProductController?: ProductCreationController;
  readonly creation?: ProductCreationController;
  readonly productMaintenanceController?: ProductMaintenanceController;
  readonly maintenanceController?: ProductMaintenanceController;
  readonly updateProductController?: ProductMaintenanceController;
  readonly maintenance?: ProductMaintenanceController;
  readonly productDeletionController?: ProductDeletionAdapter;
  readonly deletionController?: ProductDeletionAdapter;
  readonly deletion?: ProductDeletionAdapter;
  readonly deleteProductUseCase?: DeleteProductUseCase;
}

interface ResolvedProductControllers {
  readonly creation: ProductCreationController;
  readonly maintenance: ProductMaintenanceController;
  readonly deletion: ProductDeletionController;
}

interface ProductRouteTarget {
  use(path: string, router: Router): unknown;
}

type AsyncControllerAction = (
  request: Request,
  response: Response,
) => Promise<void>;

/**
 * Registra las rutas relativas del recurso producto. El router resultante
 * está pensado para montarse en /products desde la configuración de Express.
 */
export function createProductRouter(
  dependencies: ProductRouteDependencies,
): Router;
export function createProductRouter(
  productCreationController: ProductCreationController,
  productMaintenanceController: ProductMaintenanceController,
  productDeletion: ProductDeletionAdapter,
): Router;
export function createProductRouter(
  creationOrDependencies:
    | ProductCreationController
    | ProductRouteDependencies,
  productMaintenanceController?: ProductMaintenanceController,
  productDeletion?: ProductDeletionAdapter,
): Router {
  return buildProductRouter(
    creationOrDependencies,
    productMaintenanceController,
    productDeletion,
  );
}

/**
 * Monta el recurso completo en una aplicación o router de Express y devuelve
 * el router creado para facilitar su inspección en pruebas de integración.
 */
export function registerProductRoutes(
  target: ProductRouteTarget,
  creationOrDependencies:
    | ProductCreationController
    | ProductRouteDependencies,
  productMaintenanceController?: ProductMaintenanceController,
  productDeletion?: ProductDeletionAdapter,
  basePath: string = PRODUCT_ROUTES_BASE_PATH,
): Router {
  const router = buildProductRouter(
    creationOrDependencies,
    productMaintenanceController,
    productDeletion,
  );

  target.use(basePath, router);

  return router;
}

export class ProductRoutes {
  public readonly router: Router;

  constructor(
    creationOrDependencies:
      | ProductCreationController
      | ProductRouteDependencies,
    productMaintenanceController?: ProductMaintenanceController,
    productDeletion?: ProductDeletionAdapter,
  ) {
    this.router = buildProductRouter(
      creationOrDependencies,
      productMaintenanceController,
      productDeletion,
    );
  }

  getRouter(): Router {
    return this.router;
  }
}

function buildProductRouter(
  creationOrDependencies:
    | ProductCreationController
    | ProductRouteDependencies,
  productMaintenanceController?: ProductMaintenanceController,
  productDeletion?: ProductDeletionAdapter,
): Router {
  const controllers = resolveControllers(
    creationOrDependencies,
    productMaintenanceController,
    productDeletion,
  );
  const router = Router();

  router.post(
    '/',
    toRequestHandler((request, response) =>
      controllers.creation.handle(request, response),
    ),
  );

  router.get(
    '/:id',
    toRequestHandler((request, response) =>
      controllers.maintenance.get(request, response),
    ),
  );

  router.put(
    '/:id',
    toRequestHandler((request, response) =>
      controllers.maintenance.update(request, response),
    ),
  );

  router.delete(
    '/:id',
    toRequestHandler((request, response) =>
      controllers.deletion.delete(request, response),
    ),
  );

  return router;
}

function resolveControllers(
  creationOrDependencies:
    | ProductCreationController
    | ProductRouteDependencies,
  productMaintenanceController?: ProductMaintenanceController,
  productDeletion?: ProductDeletionAdapter,
): ResolvedProductControllers {
  let creation: ProductCreationController | undefined;
  let maintenance: ProductMaintenanceController | undefined;
  let deletionAdapter: ProductDeletionAdapter | undefined;

  if (isRouteDependencies(creationOrDependencies)) {
    const dependencies = creationOrDependencies;

    creation = firstDefined(
      dependencies.productCreationController,
      dependencies.creationController,
      dependencies.createProductController,
      dependencies.creation,
    );
    maintenance = firstDefined(
      dependencies.productMaintenanceController,
      dependencies.maintenanceController,
      dependencies.updateProductController,
      dependencies.maintenance,
    );
    deletionAdapter = firstDefined(
      dependencies.productDeletionController,
      dependencies.deletionController,
      dependencies.deletion,
      dependencies.deleteProductUseCase,
    );
  } else {
    creation = creationOrDependencies;
    maintenance = productMaintenanceController;
    deletionAdapter = productDeletion;
  }

  if (
    creation === undefined ||
    maintenance === undefined ||
    deletionAdapter === undefined
  ) {
    throw new Error(
      'No fue posible construir las rutas: faltan controladores de productos o el caso de uso de eliminación.',
    );
  }

  return {
    creation,
    maintenance,
    deletion: resolveDeletionController(deletionAdapter),
  };
}

function resolveDeletionController(
  adapter: ProductDeletionAdapter,
): ProductDeletionController {
  if (adapter instanceof ProductDeletionController) {
    return adapter;
  }

  return new ProductDeletionController(adapter as DeleteProductUseCase);
}

function isRouteDependencies(
  value: ProductCreationController | ProductRouteDependencies,
): value is ProductRouteDependencies {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'productCreationController' in value ||
    'creationController' in value ||
    'createProductController' in value ||
    'creation' in value ||
    'productMaintenanceController' in value ||
    'maintenanceController' in value ||
    'updateProductController' in value ||
    'maintenance' in value ||
    'productDeletionController' in value ||
    'deletionController' in value ||
    'deletion' in value ||
    'deleteProductUseCase' in value
  );
}

function firstDefined<T>(
  ...values: Array<T | undefined>
): T | undefined {
  return values.find((value): value is T => value !== undefined);
}

function toRequestHandler(
  action: AsyncControllerAction,
): RequestHandler {
  return (
    request: Request,
    response: Response,
    next: NextFunction,
  ): void => {
    void Promise.resolve()
      .then(() => action(request, response))
      .catch(next);
  };
}

export const createProductRoutes = createProductRouter;
export const buildProductRouterFactory = createProductRouter;
export const buildProductRoutes = createProductRouter;
export const productRoutes = createProductRouter;

export default createProductRouter;

// === ARCHIVO: src/infrastructure/http/middlewares/error-handler.ts ===
import { NextFunction, Request, Response } from 'express';

import { ErrorResponseBody } from '../../../domain/models/contract.types';
import {
  ProductConflictError,
  ProductDomainError,
  ProductNotFoundError,
  ProductValidationError,
} from '../../../domain/errors/product.errors';

function resolveStatusCode(statusCode: number): number {
  const isValidHttpStatus =
    Number.isInteger(statusCode) && statusCode >= 400 && statusCode <= 599;

  return isValidHttpStatus ? statusCode : 500;
}

function sendError(
  response: Response,
  statusCode: number,
  code: string,
  message: string,
  details?: Record<string, unknown>,
): void {
  const body: ErrorResponseBody =
    details === undefined
      ? { code, message }
      : { code, message, details };

  response.status(resolveStatusCode(statusCode)).json(body);
}

function sendDomainError(
  response: Response,
  error: ProductDomainError,
): void {
  sendError(
    response,
    error.statusCode,
    error.code,
    error.message,
    error.details,
  );
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const bodyParsingError = error as SyntaxError & {
    status?: unknown;
    type?: unknown;
  };

  return (
    bodyParsingError.status === 400 &&
    (bodyParsingError.type === 'entity.parse.failed' || 'body' in error)
  );
}

/**
 * Último middleware de la cadena HTTP. Los errores conocidos conservan el
 * código y estado definidos por el dominio; cualquier excepción inesperada
 * se oculta al cliente para no filtrar detalles internos.
 */
export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ProductValidationError) {
    sendDomainError(response, error);
    return;
  }

  if (error instanceof ProductNotFoundError) {
    sendDomainError(response, error);
    return;
  }

  if (error instanceof ProductConflictError) {
    sendDomainError(response, error);
    return;
  }

  // Incluye errores de dominio sin una rama específica, como indisponibilidad
  // de persistencia, y cualquier nueva subclase que defina su propio estado.
  if (error instanceof ProductDomainError) {
    sendDomainError(response, error);
    return;
  }

  if (isMalformedJsonError(error)) {
    sendError(
      response,
      400,
      'INVALID_JSON_BODY',
      'The request body contains malformed JSON.',
    );
    return;
  }

  console.error('[http] Unhandled request error', error);

  sendError(
    response,
    500,
    'INTERNAL_ERROR',
    'An unexpected error occurred while processing the request.',
  );
}

export const errorRequestHandler = errorHandler;
export default errorHandler;

// === ARCHIVO: src/main.ts ===
import { startServer } from './server';

/**
 * Punto de entrada del proceso. La composición de dependencias y la apertura
 * del socket viven en server.ts para que las pruebas puedan importar la
 * aplicación sin levantar un servidor real.
 *
 * El arranque no depende de DynamoDB: el cliente AWS se construye sin abrir
 * conexiones y cualquier fallo de red se manifiesta al atender peticiones.
 */
function bootstrap(): void {
  const server = startServer();

  const shutdown = (signal: string): void => {
    console.log(`[server] Señal ${signal} recibida; cerrando conexiones...`);
    server.close((error) => {
      if (error) {
        console.error('[server] Error al cerrar el servidor HTTP', error);
        process.exitCode = 1;
        return;
      }

      console.log('[server] Servidor HTTP detenido correctamente.');
      process.exitCode = 0;
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  // Node 22 termina el proceso ante rechazos sin manejar; se registra el
  // motivo para no perder trazabilidad de tareas en segundo plano.
  process.on('unhandledRejection', (reason) => {
    console.error('[server] Promesa rechazada sin manejar', reason);
  });
}

bootstrap();

// === ARCHIVO: src/app.ts ===
import express, { Express, Request, Response } from 'express';
import { AppEnvironment, loadEnvironment } from './config/environment';
import { CreateProductService } from './application/use-cases/create-product.service';
import { DeleteProductService } from './application/use-cases/delete-product.service';
import { GetProductService } from './application/use-cases/get-product.service';
import { UpdateProductService } from './application/use-cases/update-product.service';
import { ProductCreationController } from './infrastructure/http/controllers/product-creation.controller';
import { ProductDeletionController } from './infrastructure/http/controllers/product-deletion.controller';
import { ProductMaintenanceController } from './infrastructure/http/controllers/product-maintenance.controller';
import { errorHandler } from './infrastructure/http/middlewares/error-handler';
import { createProductRoutes } from './infrastructure/http/routes/product.routes';
import { DynamoDbClient } from './infrastructure/persistence/dynamodb/dynamo-db.client';
import { DynamoProductRepository } from './infrastructure/persistence/dynamodb/dynamo-product.repository';

export const PRODUCTS_BASE_PATH = '/products';
export const HEALTH_PATH = '/health';

/**
 * Raíz de composición: construye los adaptadores de infraestructura y conecta
 * las piezas de casos de uso y controladores con el router de Express.
 * Esta función solo cablea dependencias; la lógica de cada operación vive en
 * sus propios archivos. Los casos de uso reciben el puerto ProductRepository y
 * ningún controlador conoce DynamoDB ni el SDK de AWS.
 */
export function createApp(
  environment: AppEnvironment = loadEnvironment(),
): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false }));

  app.get(HEALTH_PATH, (_request: Request, response: Response) => {
    response.status(200).json({
      status: 'ok',
      service: environment.serviceName,
      environment: environment.nodeEnv,
    });
  });

  const dynamoDbClient = new DynamoDbClient(environment.dynamodb);
  const productRepository = new DynamoProductRepository(
    dynamoDbClient,
    environment.dynamodb.tableName,
  );

  const deleteProductService = new DeleteProductService(productRepository);
  const productDeletionController = new ProductDeletionController(
    deleteProductService,
  );

  // Las piezas de creación, consulta y actualización se consumen desde sus
  // archivos dueños; aquí solo se instancian y se entregan al router.
  const productRouter = createProductRoutes(
    new ProductCreationController(new CreateProductService(productRepository)),
    new ProductMaintenanceController(
      new GetProductService(productRepository),
      new UpdateProductService(productRepository),
    ),
    productDeletionController,
  );

  app.use(PRODUCTS_BASE_PATH, productRouter);

  app.use((request: Request, response: Response) => {
    response.status(404).json({
      code: 'ROUTE_NOT_FOUND',
      message: `No existe la ruta ${request.method} ${request.originalUrl}.`,
    });
  });

  app.use(errorHandler);

  return app;
}

export default createApp;

// === ARCHIVO: src/server.ts ===
import { Server } from 'node:http';
import { Express } from 'express';
import { createApp } from './app';
import { AppEnvironment, loadEnvironment } from './config/environment';

export interface ServerStartupOptions {
  readonly environment?: AppEnvironment;
  readonly app?: Express;
}

/**
 * Carga la configuración e inicia el servidor HTTP sin bloquear el arranque
 * por dependencias externas. La construcción del cliente DynamoDB no abre
 * conexiones ni crea tablas; si el servicio no está disponible, la API queda
 * escuchando y los errores se reportan por petición mediante el adaptador.
 */
export function startServer(options: ServerStartupOptions = {}): Server {
  const environment = options.environment ?? loadEnvironment();
  const app = options.app ?? createApp(environment);

  const server = app.listen(environment.port, () => {
    console.log(
      `[server] ${environment.serviceName} escuchando en ` +
        `http://localhost:${environment.port} (${environment.nodeEnv})`,
    );
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `[server] El puerto ${environment.port} ya está en uso. ` +
          'Define PORT con otro valor o detén el proceso que lo ocupa.',
      );
    } else {
      console.error('[server] No fue posible iniciar el servidor HTTP', error);
    }

    process.exitCode = 1;
  });

  return server;
}

export function bootstrap(): Server {
  return startServer();
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
