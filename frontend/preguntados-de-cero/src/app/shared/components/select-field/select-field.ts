import { Component, ElementRef, input, viewChild } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

export interface SelectOption<T> {
  value: T;
  label: string;
}

/**
 * Desplegable con el mismo look que app-text-field (la lista de un <select> nativo no se puede estilar).
 * <details> resuelve abrir/cerrar y los radios resuelven la seleccion con teclado.
 */
@Component({
  selector: 'app-select-field',
  imports: [ReactiveFormsModule],
  templateUrl: './select-field.html',
  styleUrls: ['../../styles/field.css', './select-field.css'],
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class SelectField<T> {
  control = input.required<FormControl<T | null>>();
  fieldId = input.required<string>();
  label = input.required<string>();
  options = input.required<SelectOption<T>[]>();
  placeholder = input('Seleccione una opcion');
  emptyText = input('No hay opciones disponibles');

  private details = viewChild.required<ElementRef<HTMLDetailsElement>>('details');
  private trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');

  protected get selectedLabel(): string | undefined {
    return this.options().find((option) => option.value === this.control().value)?.label;
  }

  protected onDocumentClick(event: MouseEvent) {
    // detail es 0 en los clicks que generan las flechas sobre un radio: la lista sigue abierta
    if (event.detail > 0 && !this.trigger().nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  protected confirm(event: Event) {
    event.preventDefault();
    this.close();
    this.trigger().nativeElement.focus();
  }

  protected close() {
    this.details().nativeElement.open = false;
  }
}
