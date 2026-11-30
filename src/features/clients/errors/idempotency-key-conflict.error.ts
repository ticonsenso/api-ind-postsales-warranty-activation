import { InvalidRequestError } from '../../../common/errors/invalid-request.error';

const IDEMPOTENCY_KEY_CONFLICT_CODE = 'IDEMPOTENCY_KEY_CONFLICT';
const IDEMPOTENCY_KEY_CONFLICT_MESSAGE = 'La clave de la solicitud ya fue usada con otros datos.';

/**
 * Error cuando la `Idempotency-Key` coincide con el `Id` de una cuenta que no corresponde a un intento anterior de la
 * misma solicitud (otro origen u otra identificación).
 *
 * El mensaje es genérico a propósito: no revela si la cuenta existe ni a quién pertenece.
 *
 * @author Esteban
 * @since 2026-11-27
 */
export class IdempotencyKeyConflictError extends InvalidRequestError {
  constructor() {
    super(IDEMPOTENCY_KEY_CONFLICT_CODE, IDEMPOTENCY_KEY_CONFLICT_MESSAGE);
  }
}
