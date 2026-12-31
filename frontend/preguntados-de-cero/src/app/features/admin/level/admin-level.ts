import { Component, inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { naturalNumber } from '@/app/shared/utils/natural-number';
import { registerErrorMessage } from '@/app/shared/utils/register-error-message';
import { notBlank } from '@/app/shared/utils/validators';
import { AdminForm } from '../components/admin-form/admin-form';
import { trackDraft } from '../utils/track-draft';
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

  protected form = new FormGroup({
    level: new FormControl('', { nonNullable: true, validators: [notBlank, naturalNumber] }),
  });

  constructor() {
    trackDraft(this.form, () => (this.hasDraft ? LEVEL_MESSAGES.unsaved : null));
  }

  private get hasDraft(): boolean {
    return !this.form.controls.level.hasError('blank');
  }

  protected get canSubmit(): boolean {
    return this.hasDraft && !this.levelRegister.getIsLoading;
  }

  protected register() {
    if (!this.canSubmit) return;

    if (this.form.invalid) {
      this.toast.error(LEVEL_MESSAGES.invalid);
      return;
    }

    this.levelRegister.register(
      Number(this.form.controls.level.value.trim()),
      () => {
        this.form.reset();
        this.toast.success(LEVEL_MESSAGES.registered);
      },
      (error) => this.toast.error(registerErrorMessage(error.status, LEVEL_MESSAGES)),
    );
  }
}
