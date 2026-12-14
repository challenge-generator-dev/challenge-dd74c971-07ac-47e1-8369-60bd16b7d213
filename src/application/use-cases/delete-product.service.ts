import { DeleteProductUseCase } from '../../domain/ports/delete-product.use-case';
import { GetProductUseCase } from '../../domain/ports/get-product.use-case';
import { ProductRepository } from '../../domain/ports/product.repository';
import { GetProductService } from './get-product.service';

/**
 * Orquesta la eliminación de productos sin conocer detalles de HTTP ni de
 * DynamoDB. La validación del identificador y la verificación de existencia
 * se delegan en la pieza de consulta, que es su dueña: así la regla vive en un
 * único lugar. Los fallos del repositorio se propagan sin convertirse en
 * eliminaciones exitosas.
 */
export class DeleteProductService implements DeleteProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly getProductUseCase: GetProductUseCase = new GetProductService(
      productRepository,
    ),
  ) {}

  async delete(id: string): Promise<void> {
    // Lanza ProductValidationError o ProductNotFoundError si no procede borrar.
    await this.getProductUseCase.findById(id);

    await this.productRepository.delete(id);
  }
}