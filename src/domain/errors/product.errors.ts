export type ProductErrorCode =
  | 'PRODUCT_VALIDATION_ERROR'
  | 'PRODUCT_NOT_FOUND'
  | 'PRODUCT_CONFLICT'
  | 'DUPLICATE_PRODUCT_NAME'
  | 'PRODUCT_ALREADY_EXISTS'
  | 'PRODUCT_PERSISTENCE_UNAVAILABLE';

export type ProductErrorDetails = Record<string, unknown>;

/**
 * Base de errores controlados del dominio. Los adaptadores HTTP pueden usar
 * statusCode y code sin conocer los detalles de cada operación.
 */
export class ProductDomainError extends Error {
  readonly code: ProductErrorCode;
  readonly statusCode: number;
  readonly details?: ProductErrorDetails;

  constructor(
    message: string,
    code: ProductErrorCode,
    statusCode: number,
    details?: ProductErrorDetails,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = new.target.name;
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ProductValidationError extends ProductDomainError {
  constructor(message: string, details?: ProductErrorDetails) {
    super(message, 'PRODUCT_VALIDATION_ERROR', 400, details);
  }
}

export class ProductNotFoundError extends ProductDomainError {
  constructor(productId?: string) {
    const message = productId
      ? `Product with id "${productId}" was not found.`
      : 'Product was not found.';

    super(
      message,
      'PRODUCT_NOT_FOUND',
      404,
      productId ? { productId } : undefined,
    );
  }
}

export class ProductConflictError extends ProductDomainError {
  constructor(message: string, details?: ProductErrorDetails) {
    super(message, 'PRODUCT_CONFLICT', 409, details);
  }
}

export class DuplicateProductNameError extends ProductConflictError {
  constructor(productName?: string) {
    const message = productName
      ? `A product named "${productName}" already exists.`
      : 'A product with the same name already exists.';

    super(message, productName ? { productName } : undefined);
    this.name = new.target.name;
    Object.defineProperty(this, 'code', {
      value: 'DUPLICATE_PRODUCT_NAME',
      enumerable: true,
    });
  }
}

export class ProductAlreadyExistsError extends ProductConflictError {
  constructor(productId?: string) {
    const message = productId
      ? `A product with id "${productId}" already exists.`
      : 'A product with the same identifier already exists.';

    super(message, productId ? { productId } : undefined);
    this.name = new.target.name;
    Object.defineProperty(this, 'code', {
      value: 'PRODUCT_ALREADY_EXISTS',
      enumerable: true,
    });
  }
}

export class ProductPersistenceUnavailableError extends ProductDomainError {
  constructor(operation = 'unknown', cause?: unknown) {
    super(
      `Product persistence is unavailable while executing ${operation}.`,
      'PRODUCT_PERSISTENCE_UNAVAILABLE',
      503,
      { operation },
      cause === undefined ? undefined : { cause },
    );
  }
}

export {
  ProductValidationError as InvalidProductError,
  ProductValidationError as InvalidProductDataError,
  DuplicateProductNameError as ProductNameAlreadyExistsError,
  ProductPersistenceUnavailableError as PersistenceUnavailableError,
  ProductPersistenceUnavailableError as ProductRepositoryUnavailableError,
};