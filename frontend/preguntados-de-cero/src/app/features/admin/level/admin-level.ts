import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { UnsavedChangesService } from '@/app/core/services/unsaved-changes/unsaved-changes.service';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { isNaturalNumber } from '@/app/shared/utils/natural-number';
import { registerErrorMessage } from '@/app/shared/utils/register-error-message';
import { AdminForm } from '../components/admin-form/admin-form';
import { LEVEL_MESSAGES } from './level-messages';
import { LevelRegisterService } from './services/level-register.service';

@Component({
  selector: 'app-admin-level',
  imports: [AdminForm, TextField, PillButton],
  providers: [LevelRegisterService, LoadStateService],
  host: { class: 'accent-lilac' },
  templateUrl: './admin-level.html',
  styleUrl: './admin-level.css',
})
export class AdminLevel {
  private levelRegister = inject(LevelRegisterService);
  private toast = inject(ToastService);
  private unsavedChanges = inject(UnsavedChangesService);

  protected level = signal('');
  protected canSubmit = computed(
    () => this.level().trim().length > 0 && !this.levelRegister.getIsLoading
  );

  constructor() {
    effect(() => {
      if (this.level().trim().length > 0) {
        this.unsavedChanges.warnWith(LEVEL_MESSAGES.unsaved);
      } else {
        this.unsavedChanges.clear();
      }
    });

    inject(DestroyRef).onDestroy(() => {
      this.unsavedChanges.clear();
      this.toast.dismiss();
    });
  }

  protected onLevelChange(value: string) {
    this.level.set(value);
    this.toast.dismiss();
  }

  protected register() {
    const value = this.level().trim();
    if (!this.canSubmit()) return;

    if (!isNaturalNumber(value)) {
      this.toast.error(LEVEL_MESSAGES.invalid);
      return;
    }

    this.levelRegister.register(
      Number(value),
      () => {
        this.level.set('');
        this.toast.success(LEVEL_MESSAGES.registered);
      },
      (error) => this.toast.error(registerErrorMessage(error.status, LEVEL_MESSAGES))
    );
  }
}
