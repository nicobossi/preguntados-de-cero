import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-text-field',
  imports: [],
  templateUrl: './text-field.html',
  styleUrl: './text-field.css',
})
export class TextField {
  fieldId = input.required<string>();
  label = input.required<string>();
  placeholder = input('');
  inputMode = input<'text' | 'numeric'>('text');
  /** true: textarea con scroll interno. La altura visible se define con `rows`. */
  multiline = input(false);
  rows = input(3);
  /** Tope de caracteres: el navegador impide seguir escribiendo y recorta lo que se pega. */
  maxLength = input<number | null>(null);
  value = model('');

  protected onInput(event: Event) {
    const field = event.target as HTMLInputElement | HTMLTextAreaElement;
    const limit = this.maxLength();

    // Respaldo del atributo maxlength (ej. texto que entra por IME o autocompletado)
    if (limit !== null && field.value.length > limit) {
      field.value = field.value.slice(0, limit);
    }
    this.value.set(field.value);
  }
}
