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
  value = model('');

  protected onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
