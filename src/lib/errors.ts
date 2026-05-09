export class CrediecoreError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 400,
  ) {
    super(message);
    this.name = 'CrediecoreError';
  }
}

export const ERRORS = {
  INVALID_CREDENTIALS: { code: 'INVALID_CREDENTIALS', message: 'Credenciales inválidas', status: 401 },
  UNAUTHORIZED: { code: 'UNAUTHORIZED', message: 'No autorizado', status: 403 },
  NOT_FOUND: { code: 'NOT_FOUND', message: 'No encontrado', status: 404 },
  VALIDATION_ERROR: { code: 'VALIDATION_ERROR', message: 'Error de validación', status: 400 },
  CONFLICT: { code: 'CONFLICT', message: 'Conflicto', status: 409 },
  INTERNAL_ERROR: { code: 'INTERNAL_ERROR', message: 'Error interno del servidor', status: 500 },
};
