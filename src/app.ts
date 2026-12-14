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