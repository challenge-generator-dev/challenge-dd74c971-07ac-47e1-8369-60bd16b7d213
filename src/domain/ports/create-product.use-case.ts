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