import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-field',
  imports: [ReactiveFormsModule],
  templateUrl: './text-field.html',
  styleUrls: ['../../styles/field.css', './text-field.css'],
})
export class TextField {
  control = input.required<FormControl<string>>();
  fieldId = input.required<string>();
  label = input.required<string>();
  placeholder = input('');
  inputMode = input<'text' | 'numeric'>('text');
  /** true: textarea con scroll interno. La altura visible se define con `rows`. */
  multiline = input(false);
  rows = input(3);
  /** Tope de caracteres: el navegador impide seguir escribiendo y recorta lo que se pega. */
  maxLength = input<number | null>(null);
}
