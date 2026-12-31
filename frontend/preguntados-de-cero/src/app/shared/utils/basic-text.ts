import { ValidatorFn } from '@angular/forms';

const BASIC_TEXT_PATTERN = /^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ0-9 .,:_()&¿?¡!-]+$/;

export function basicText(maxLength: number): ValidatorFn {
  return ({ value }) => {
    const text = value.trim();
    const isValid = text.length <= maxLength && BASIC_TEXT_PATTERN.test(text);

    return isValid ? null : { basicText: true };
  };
}
