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