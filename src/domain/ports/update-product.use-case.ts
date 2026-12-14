import { Product } from '../models/product';
import { UpdateProductInput } from '../models/update-product.input';

/**
 * Puerto de entrada del caso de uso de actualización de productos.
 *
 * El adaptador HTTP depende de este contrato y nunca de la clase concreta
 * del servicio de aplicación. El identificador viaja por separado porque lo
 * aporta la ruta y la actualización no puede modificarlo.
 */
export interface UpdateProductUseCase {
  /**
   * Actualiza los campos provistos de un producto existente.
   *
   * Reglas que debe garantizar cualquier implementación: exigir al menos un
   * campo modificable, validar nombre y precio cuando estén presentes,
   * conservar los atributos omitidos y distinguir la ausencia del producto
   * de un fallo de la dependencia de persistencia.
   *
   * @param id identificador del producto tomado de la ruta.
   * @param changes campos modificables de la actualización.
   * @returns el producto resultante luego de persistir los cambios.
   */
  update(id: string, changes: UpdateProductInput): Promise<Product>;
}