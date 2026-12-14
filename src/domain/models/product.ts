/**
 * Representación de un producto dentro del dominio.
 * No contiene referencias a Express, DynamoDB ni a ningún otro adaptador.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  category?: string;
}

export type ProductId = Product['id'];
export type ProductName = Product['name'];
export type ProductPrice = Product['price'];

/**
 * Crea una copia explícita del producto para evitar propagar propiedades
 * adicionales que pudieran llegar desde una capa de infraestructura.
 */
export function createProductSnapshot(product: Product): Product {
  const snapshot: Product = {
    id: product.id,
    name: product.name,
    price: product.price,
  };

  if (product.description !== undefined) {
    snapshot.description = product.description;
  }

  if (product.category !== undefined) {
    snapshot.category = product.category;
  }

  return snapshot;
}

/**
 * Verificación estructural para valores recuperados de una fuente externa.
 * Las reglas de negocio se aplican en los casos de uso antes de persistir.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const hasValidIdentity =
    typeof candidate.id === 'string' && typeof candidate.name === 'string';
  const hasValidPrice =
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    candidate.price > 0;
  const hasValidDescription =
    candidate.description === undefined ||
    typeof candidate.description === 'string';
  const hasValidCategory =
    candidate.category === undefined ||
    typeof candidate.category === 'string';

  return (
    hasValidIdentity &&
    hasValidPrice &&
    hasValidDescription &&
    hasValidCategory
  );
}