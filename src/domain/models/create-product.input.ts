/**
 * Datos necesarios para registrar un producto.
 * El identificador lo aporta quien invoca el caso de uso para que la
 * operación pueda ser idempotente a nivel de validación de duplicados.
 */
export interface CreateProductInput {
  id: string;
  name: string;
  price: number;
  description?: string;
  category?: string;
}

export type CreateProductField = keyof CreateProductInput;

export const REQUIRED_CREATE_PRODUCT_FIELDS = [
  'id',
  'name',
  'price',
] as const;

export const OPTIONAL_CREATE_PRODUCT_FIELDS = [
  'description',
  'category',
] as const;

/**
 * Comprueba únicamente la forma del objeto recibido. No normaliza el nombre
 * ni decide si el producto puede crearse: esas reglas pertenecen al caso de uso.
 */
export function isCreateProductInput(
  value: unknown,
): value is CreateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasRequiredFields =
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price);
  const hasValidOptionalFields =
    (candidate.description === undefined ||
      typeof candidate.description === 'string') &&
    (candidate.category === undefined ||
      typeof candidate.category === 'string');

  return hasRequiredFields && hasValidOptionalFields;
}