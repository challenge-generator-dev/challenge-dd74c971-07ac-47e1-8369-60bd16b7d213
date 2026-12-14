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