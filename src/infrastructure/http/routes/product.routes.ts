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