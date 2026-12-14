import { NextFunction, Request, Response } from 'express';

import { ErrorResponseBody } from '../../../domain/models/contract.types';
import {
  ProductConflictError,
  ProductDomainError,
  ProductNotFoundError,
  ProductValidationError,
} from '../../../domain/errors/product.errors';

function resolveStatusCode(statusCode: number): number {
  const isValidHttpStatus =
    Number.isInteger(statusCode) && statusCode >= 400 && statusCode <= 599;

  return isValidHttpStatus ? statusCode : 500;
}

function sendError(
  response: Response,
  statusCode: number,
  code: string,
  message: string,
  details?: Record<string, unknown>,
): void {
  const body: ErrorResponseBody =
    details === undefined
      ? { code, message }
      : { code, message, details };

  response.status(resolveStatusCode(statusCode)).json(body);
}

function sendDomainError(
  response: Response,
  error: ProductDomainError,
): void {
  sendError(
    response,
    error.statusCode,
    error.code,
    error.message,
    error.details,
  );
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const bodyParsingError = error as SyntaxError & {
    status?: unknown;
    type?: unknown;
  };

  return (
    bodyParsingError.status === 400 &&
    (bodyParsingError.type === 'entity.parse.failed' || 'body' in error)
  );
}

/**
 * Último middleware de la cadena HTTP. Los errores conocidos conservan el
 * código y estado definidos por el dominio; cualquier excepción inesperada
 * se oculta al cliente para no filtrar detalles internos.
 */
export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ProductValidationError) {
    sendDomainError(response, error);
    return;
  }

  if (error instanceof ProductNotFoundError) {
    sendDomainError(response, error);
    return;
  }

  if (error instanceof ProductConflictError) {
    sendDomainError(response, error);
    return;
  }

  // Incluye errores de dominio sin una rama específica, como indisponibilidad
  // de persistencia, y cualquier nueva subclase que defina su propio estado.
  if (error instanceof ProductDomainError) {
    sendDomainError(response, error);
    return;
  }

  if (isMalformedJsonError(error)) {
    sendError(
      response,
      400,
      'INVALID_JSON_BODY',
      'The request body contains malformed JSON.',
    );
    return;
  }

  console.error('[http] Unhandled request error', error);

  sendError(
    response,
    500,
    'INTERNAL_ERROR',
    'An unexpected error occurred while processing the request.',
  );
}

export const errorRequestHandler = errorHandler;
export default errorHandler;