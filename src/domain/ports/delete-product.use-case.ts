/**
 * Puerto de entrada del caso de uso de eliminación de productos.
 *
 * La operación no devuelve contenido: el adaptador HTTP responde 204 cuando
 * la promesa se resuelve y traduce la ausencia del producto a una respuesta
 * 404. El puerto se mantiene libre de Express y de DynamoDB.
 */
export interface DeleteProductUseCase {
  /**
   * Elimina un producto existente por identificador.
   *
   * Reglas que debe garantizar cualquier implementación: validar que el
   * identificador no esté vacío, delegar el borrado condicionado en el puerto
   * de persistencia y propagar tanto la ausencia del producto como los fallos
   * de la dependencia sin convertirlos en eliminaciones exitosas.
   *
   * @param id identificador del producto tomado de la ruta.
   */
  delete(id: string): Promise<void>;
}