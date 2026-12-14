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