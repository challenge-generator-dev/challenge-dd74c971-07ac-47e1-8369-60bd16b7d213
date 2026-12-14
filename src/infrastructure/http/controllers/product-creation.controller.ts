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