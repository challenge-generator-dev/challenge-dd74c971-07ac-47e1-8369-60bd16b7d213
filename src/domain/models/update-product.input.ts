/**
 * Campos modificables de un producto. El identificador se toma de la ruta y
 * por eso no forma parte de esta entrada: una actualización nunca cambia el id.
 */
export interface UpdateProductInput {
  name?: string;
  price?: number;
  description?: string;
  category?: string;
}

export const UPDATABLE_PRODUCT_FIELDS = [
  'name',
  'price',
  'description',
  'category',
] as const;

export type UpdatableProductField =
  (typeof UPDATABLE_PRODUCT_FIELDS)[number];

/**
 * Permite distinguir una petición vacía de una actualización real antes de
 * acceder al repositorio. Una propiedad presente con valor undefined no se
 * considera una modificación efectiva.
 */
export function hasAtLeastOneUpdatableField(
  input: UpdateProductInput,
): boolean {
  return UPDATABLE_PRODUCT_FIELDS.some(
    (field) => input[field] !== undefined,
  );
}

export function isUpdateProductInput(
  value: unknown,
): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasValidName =
    candidate.name === undefined || typeof candidate.name === 'string';
  const hasValidPrice =
    candidate.price === undefined ||
    (typeof candidate.price === 'number' &&
      Number.isFinite(candidate.price));
  const hasValidDescription =
    candidate.description === undefined ||
    typeof candidate.description === 'string';
  const hasValidCategory =
    candidate.category === undefined ||
    typeof candidate.category === 'string';

  return (
    hasValidName &&
    hasValidPrice &&
    hasValidDescription &&
    hasValidCategory
  );
}