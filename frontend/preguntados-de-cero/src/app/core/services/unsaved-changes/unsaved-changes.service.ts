import { computed, Injectable, signal } from '@angular/core';

/**
 * Permite que una pantalla avise que tiene datos sin guardar.
 * Quien necesite confirmar antes de descartarlos (ej. cerrar sesion) consulta este servicio.
 */
@Injectable({
  providedIn: 'root'
})
export class UnsavedChangesService {
  private pendingMessage = signal<string | null>(null);

  /** Mensaje a mostrar al usuario antes de perder los datos, o null si no hay nada pendiente. */
  readonly warning = this.pendingMessage.asReadonly();
  readonly hasChanges = computed(() => this.pendingMessage() !== null);

  warnWith(message: string) {
    this.pendingMessage.set(message);
  }

  clear() {
    this.pendingMessage.set(null);
  }
}
