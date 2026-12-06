import { HttpStatusCode } from '@angular/common/http';

export const LEVEL_MESSAGES = {
  invalid: 'Solo se aceptan numeros naturales',
  duplicated: 'El Nivel ingresado ya se encuentra registrado',
  registered: 'El nivel fue registrado exitosamente',
  unexpected: 'No pudimos registrar el nivel. Intentá de nuevo en unos minutos.',
  unsaved: 'Tenés un nivel sin registrar, si salís ahora se perderá.',
} as const;

/** Mensaje para el usuario segun el status con el que respondio el backend. */
export function registerErrorMessage(status: number): string {
  switch (status) {
    case HttpStatusCode.BadRequest:
      return LEVEL_MESSAGES.invalid;
    case HttpStatusCode.Conflict:
      return LEVEL_MESSAGES.duplicated;
    default:
      return LEVEL_MESSAGES.unexpected;
  }
}
