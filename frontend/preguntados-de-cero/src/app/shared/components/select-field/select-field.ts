import { Component, computed, ElementRef, inject, input, model, signal } from '@angular/core';

export interface SelectOption<T> {
  value: T;
  label: string;
}

/** Desplegable con el mismo look que app-text-field (el <select> nativo no se puede estilar). */
@Component({
  selector: 'app-select-field',
  imports: [],
  templateUrl: './select-field.html',
  styleUrl: './select-field.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class SelectField<T> {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  fieldId = input.required<string>();
  label = input.required<string>();
  placeholder = input('Seleccione una opcion');
  emptyText = input('No hay opciones disponibles');
  options = input.required<SelectOption<T>[]>();
  value = model<T | null>(null);

  protected isOpen = signal(false);
  /** Opcion resaltada con el teclado / mouse mientras la lista esta abierta. */
  protected activeIndex = signal(-1);

  protected selectedLabel = computed(
    () => this.options().find((option) => option.value === this.value())?.label ?? null
  );

  protected toggle() {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  protected select(option: SelectOption<T>) {
    this.value.set(option.value);
    this.close();
  }

  protected onTriggerKeydown(event: KeyboardEvent) {
    const last = this.options().length - 1;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.isOpen() ? this.activeIndex.update((i) => Math.min(i + 1, last)) : this.open();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.activeIndex.update((i) => Math.max(i - 1, 0));
        break;
      case 'Enter':
      case ' ': {
        const active = this.options()[this.activeIndex()];
        if (this.isOpen() && active) {
          event.preventDefault();
          this.select(active);
        }
        break;
      }
    }
  }

  protected optionId(index: number) {
    return `${this.fieldId()}-option-${index}`;
  }

  protected onDocumentClick(event: MouseEvent) {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  close() {
    this.isOpen.set(false);
  }

  private open() {
    const selected = this.options().findIndex((option) => option.value === this.value());
    this.activeIndex.set(Math.max(selected, 0));
    this.isOpen.set(true);
  }
}
