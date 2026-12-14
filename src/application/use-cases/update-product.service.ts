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