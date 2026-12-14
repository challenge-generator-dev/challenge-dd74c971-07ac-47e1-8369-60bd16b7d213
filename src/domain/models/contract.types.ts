import { Product } from './product';

/**
 * Tipos auxiliares compartidos por los adaptadores para representar el
 * contrato HTTP sin acoplar el dominio a Express.
 */
export type Sin = undefined;
export type Cuerpo = Record<string, unknown>;
export type SinCuerpo = Sin;
export type CuerpoVacio = Record<string, never>;
export type NoContentBody = SinCuerpo;
export type EmptyResponseBody = SinCuerpo;

export type ProductResponse = Product;
export type ProductCollectionResponse = Product[];
export type SuccessfulWriteStatus = 200 | 201;
export type SuccessfulHttpStatus = SuccessfulWriteStatus | 204;

export interface RespuestaSinCuerpo {
  readonly statusCode: 204;
  readonly body?: SinCuerpo;
}

export interface ErrorResponseBody {
  readonly code: string;
  readonly message: string;
  readonly details?: Record<string, unknown>;
}

export function crearRespuestaSinCuerpo(): RespuestaSinCuerpo {
  return { statusCode: 204 };
}

export function esCuerpoVacio(value: unknown): value is CuerpoVacio {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.keys(value).length === 0;
}