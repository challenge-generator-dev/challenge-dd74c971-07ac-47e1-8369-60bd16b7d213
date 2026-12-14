import { Product } from '../models/product';

/**
 * Puerto de entrada para consultar un producto por su identificador.
 *
 * Los adaptadores de entrada dependen de este contrato y los casos de uso lo
 * implementan. La consulta devuelve el producto cuando existe; la ausencia se
 * comunica mediante el error de dominio correspondiente, sin exponer detalles
 * de la persistencia.
 */
export interface GetProductUseCase {
  findById(id: string): Promise<Product>;
}