import { Product } from '../models/product';

/**
 * Resultado de una operación de escritura condicionada.
 *
 * - `created` / `updated` / `deleted`: la condición se cumplió y el cambio
 *   quedó persistido.
 * - `already_exists`: la escritura se condicionó a ausencia y ya existía un
 *   producto (o un bloqueo de nombre) equivalente.
 * - `not_found`: la escritura se condicionó a existencia y el producto no
 *   estaba presente, por lo que no se modificó ningún ítem.
 *
 * Los fallos de dependencia (red, throttling, credenciales, tabla ausente)
 * NO se representan como resultado: se propagan como excepción tipada para
 * que la ausencia nunca se confunda con una caída de la persistencia.
 */
export type ProductWriteOutcome =
  | 'created'
  | 'updated'
  | 'deleted'
  | 'already_exists'
  | 'not_found';

/**
 * Puerto de persistencia de productos.
 *
 * Es el único contrato que los casos de uso conocen para consultar y
 * modificar productos. Vive en el dominio: la interfaz la define esta capa
 * y la implementación concreta (DynamoDB) pertenece a infraestructura.
 * Ningún método recibe ni devuelve objetos de Express, AWS SDK o de la capa
 * HTTP.
 */
export interface ProductRepository {
  /**
   * Persiste un producto nuevo impidiendo duplicados de identificador o de
   * nombre. La operación debe ser atómica: si la condición falla no queda
   * ningún ítem parcial escrito.
   */
  create(product: Product): Promise<void>;

  /**
   * Recupera un producto por su identificador.
   * Devuelve `null` únicamente cuando el ítem no existe; cualquier fallo del
   * medio de persistencia se propaga como excepción y no como ausencia.
   */
  findById(id: string): Promise<Product | null>;

  /**
   * Persiste la versión completa de un producto existente conservando su
   * identidad y aplicando las condiciones de unicidad de nombre. Si el
   * producto no existe, informa la ausencia mediante la excepción de
   * dominio correspondiente; nunca reporta una escritura exitosa vacía.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina el producto y sus bloqueos asociados. Si el identificador no
   * existe, informa la ausencia sin considerarla un borrado exitoso.
   */
  delete(id: string): Promise<void>;
}

/**
 * Nombre del puerto para composición de dependencias sin acoplar el dominio
 * a un contenedor de inyección concreto.
 */
export const PRODUCT_REPOSITORY = 'ProductRepository';