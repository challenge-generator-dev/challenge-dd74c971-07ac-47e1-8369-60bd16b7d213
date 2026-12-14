import type { Request, Response } from 'express';

import { ProductValidationError } from '../../../domain/errors/product.errors';
import type { DeleteProductUseCase } from '../../../domain/ports/delete-product.use-case';

/**
 * Adapta la operación DELETE /products/:id al caso de uso de eliminación.
 * Este controlador solo extrae el identificador de la ruta y traduce la
 * respuesta HTTP de éxito. Los errores de dominio no se formatean aquí: se
 * dejan propagar al manejador global de errores, que es el único responsable
 * de convertirlos en códigos HTTP y cuerpos de error.
 */
export class ProductDeletionController {
  constructor(
    private readonly deleteProductUseCase: DeleteProductUseCase,
  ) {}

  async delete(request: Request, response: Response): Promise<void> {
    const productId = this.extractProductId(request);

    await this.deleteProductUseCase.delete(productId);

    response.status(204).end();
  }

  private extractProductId(request: Request): string {
    const productId = request.params?.id;

    if (typeof productId !== 'string' || productId.trim().length === 0) {
      throw new ProductValidationError(
        'El identificador del producto es obligatorio para eliminarlo.',
        { field: 'id' },
      );
    }

    return productId;
  }
}