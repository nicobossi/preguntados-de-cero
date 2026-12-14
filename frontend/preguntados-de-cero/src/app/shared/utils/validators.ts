import { ValidatorFn } from '@angular/forms';

/** Como Validators.required, pero tambien rechaza los campos con solo espacios. */
export const notBlank: ValidatorFn = ({ value }) => (value.trim() ? null : { blank: true });
