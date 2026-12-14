import { ValidatorFn } from '@angular/forms';

/** Integer.MAX_VALUE de Java: el backend recibe el nivel como Integer. */
const MAX_BACKEND_INTEGER = 2_147_483_647;

/** Numero natural (>= 1) que ademas entra en el Integer del backend. */
export const naturalNumber: ValidatorFn = ({ value }) => {
  const text = value.trim();
  const isNatural = /^[1-9]\d*$/.test(text) && Number(text) <= MAX_BACKEND_INTEGER;

  return isNatural ? null : { naturalNumber: true };
};
