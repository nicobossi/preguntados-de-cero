import { afterNextRender, Component, ElementRef, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  imports: [],
  templateUrl: './confirm-modal.html',
  styleUrl: './confirm-modal.css',
  host: { '(document:keydown.escape)': 'onCancel.emit()' },
})
export class ConfirmModal {
  title = input.required<string>();
  message = input.required<string>();
  cancelLabel = input('Cancelar');
  confirmLabel = input('Confirmar');
  onCancel = output();
  onConfirm = output();

  private cancelButton = viewChild.required<ElementRef<HTMLButtonElement>>('cancelButton');

  constructor() {
    afterNextRender(() => this.cancelButton().nativeElement.focus());
  }
}
