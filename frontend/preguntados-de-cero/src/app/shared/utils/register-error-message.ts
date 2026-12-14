import { HttpStatusCode } from '@angular/common/http';

export interface RegisterErrorMessages {
  invalid: string;
  duplicated: string;
  unexpected: string;
}

/** Mensaje para el usuario segun el status con el que respondio el backend. */
export function registerErrorMessage(status: number, messages: RegisterErrorMessages): string {
  switch (status) {
    case HttpStatusCode.BadRequest:
      return messages.invalid;
    case HttpStatusCode.Conflict:
      return messages.duplicated;
    default:
      return messages.unexpected;
  }
}
