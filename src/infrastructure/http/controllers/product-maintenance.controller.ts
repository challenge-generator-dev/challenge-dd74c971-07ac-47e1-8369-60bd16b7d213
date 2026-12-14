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