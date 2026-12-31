import { Component, input } from '@angular/core';
import { TextField } from '@/app/shared/components/text-field/text-field';
import {
  THEME_DESCRIPTION_MAX_LENGTH,
  THEME_NAME_MAX_LENGTH,
  ThemeDetailsForm,
} from '../../utils/theme-details';

@Component({
  selector: 'app-theme-fields',
  imports: [TextField],
  templateUrl: './theme-fields.html',
  styleUrl: './theme-fields.css',
})
export class ThemeFields {
  form = input.required<ThemeDetailsForm>();

  protected readonly nameMaxLength = THEME_NAME_MAX_LENGTH;
  protected readonly descriptionMaxLength = THEME_DESCRIPTION_MAX_LENGTH;
}
