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