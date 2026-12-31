import { FormControl, FormGroup } from '@angular/forms';
import { basicText } from '@/app/shared/utils/basic-text';
import { notBlank } from '@/app/shared/utils/validators';

export const THEME_NAME_MAX_LENGTH = 50;
export const THEME_DESCRIPTION_MAX_LENGTH = 150;

export function createThemeDetailsForm() {
  return new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [notBlank, basicText(THEME_NAME_MAX_LENGTH)],
    }),
    description: new FormControl('', { nonNullable: true, validators: notBlank }),
  });
}

export type ThemeDetailsForm = ReturnType<typeof createThemeDetailsForm>;

export function hasThemeDetails({name, description,}: {
  name: string;
  description: string;
}): boolean {
  return !!name && !!description;
}
