import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { UnsavedChangesService } from '@/app/core/services/unsaved-changes/unsaved-changes.service';

/**
 * Comportamiento comun de las pantallas de carga (llamar desde el constructor):
 * al editar se cierra el toast y, mientras haya datos sin registrar, se avisa antes de descartarlos.
 */
export function trackDraft(form: AbstractControl, hasDraft: () => boolean, message: string) {
  const toast = inject(ToastService);
  const unsavedChanges = inject(UnsavedChangesService);
  const destroyRef = inject(DestroyRef);

  form.valueChanges.pipe(takeUntilDestroyed(destroyRef)).subscribe(() => {
    toast.dismiss();

    if (hasDraft()) {
      unsavedChanges.warnWith(message);
    } else {
      unsavedChanges.clear();
    }
  });

  destroyRef.onDestroy(() => {
    unsavedChanges.clear();
    toast.dismiss();
  });
}
