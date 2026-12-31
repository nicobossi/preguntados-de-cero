import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { UnsavedChangesService } from '@/app/core/services/unsaved-changes/unsaved-changes.service';

export function trackDraft(form: AbstractControl, draftWarning: () => string | null) {
  const toast = inject(ToastService);
  const unsavedChanges = inject(UnsavedChangesService);
  const destroyRef = inject(DestroyRef);

  form.valueChanges.pipe(takeUntilDestroyed(destroyRef)).subscribe(() => {
    toast.dismiss();

    const warning = draftWarning();
    if (warning) {
      unsavedChanges.warnWith(warning);
    } else {
      unsavedChanges.clear();
    }
  });

  destroyRef.onDestroy(() => {
    unsavedChanges.clear();
    toast.dismiss();
  });
}
