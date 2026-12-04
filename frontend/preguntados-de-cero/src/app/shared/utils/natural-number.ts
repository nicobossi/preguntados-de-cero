/** Integer.MAX_VALUE de Java: el backend recibe el nivel como Integer. */
const MAX_BACKEND_INTEGER = 2_147_483_647;

/** Numero natural (>= 1) que ademas entra en el Integer del backend. */
export function isNaturalNumber(value: string): boolean {
  return /^[1-9]\d*$/.test(value) && Number(value) <= MAX_BACKEND_INTEGER;
}
