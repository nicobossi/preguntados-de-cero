import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { SelectField, SelectOption } from '@/app/shared/components/select-field/select-field';
import { StepNav } from '@/app/shared/components/step-nav/step-nav';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { registerErrorMessage } from '@/app/shared/utils/register-error-message';
import {
  THEME_DESCRIPTION_MAX_LENGTH,
  THEME_NAME_MAX_LENGTH,
  themeName,
} from '@/app/shared/utils/theme-name';
import { notBlank } from '@/app/shared/utils/validators';
import { AdminForm } from '../components/admin-form/admin-form';
import { AdminLevelsService } from '../services/admin-levels.service';
import { trackDraft } from '../utils/track-draft';
import { ThemeRegisterService } from './services/theme-register.service';
import { THEME_MESSAGES } from './theme-messages';

@Component({
  selector: 'app-admin-theme',
  imports: [AdminForm, SelectField, TextField, StepNav, PillButton],
  providers: [AdminLevelsService, ThemeRegisterService, LoadStateService],
  host: { class: 'accent-blue', '[class.is-details-step]': 'isDetailsStep()' },
  templateUrl: './admin-theme.html',
  styleUrl: './admin-theme.css',
})
export class AdminTheme {
  private themeRegister = inject(ThemeRegisterService);
  private toast = inject(ToastService);

  protected readonly messages = THEME_MESSAGES;
  protected readonly nameMaxLength = THEME_NAME_MAX_LENGTH;
  protected readonly descriptionMaxLength = THEME_DESCRIPTION_MAX_LENGTH;

  protected form = new FormGroup({
    levelId: new FormControl<number | null>(null, Validators.required),
    name: new FormControl('', { nonNullable: true, validators: [notBlank, themeName] }),
    description: new FormControl('', { nonNullable: true, validators: notBlank }),
  });
  protected isDetailsStep = signal(false);
  protected levelOptions = signal<SelectOption<number>[]>([]);

  constructor() {
    inject(AdminLevelsService).getAll((levels) =>
      this.levelOptions.set(levels.map(({ id, level }) => ({ value: id, label: String(level) })))
    );
    trackDraft(this.form, () => this.hasDraft, THEME_MESSAGES.unsaved);
  }

  /** Valores sin trim: un campo con solo espacios igual habilita "Registrar" para poder avisar el error. */
  private get hasDraft(): boolean {
    const { name, description } = this.form.getRawValue();
    return !!(name || description);
  }

  protected get canSubmit(): boolean {
    const { name, description } = this.form.getRawValue();
    return this.isDetailsStep() && !!name && !!description && !this.themeRegister.getIsLoading;
  }

  protected goToDetails() {
    if (this.form.controls.levelId.invalid) {
      this.toast.error(THEME_MESSAGES.levelRequired);
      return;
    }
    this.toast.dismiss();
    this.isDetailsStep.set(true);
  }

  /** Los valores del 2° paso quedan en el form, asi que se conservan al volver. */
  protected goToLevel() {
    this.toast.dismiss();
    this.isDetailsStep.set(false);
  }

  protected register() {
    const { levelId, name, description } = this.form.getRawValue();
    const controls = this.form.controls;
    if (!this.canSubmit || levelId === null) return;

    if (controls.name.hasError('blank') || controls.description.hasError('blank')) {
      this.toast.error(THEME_MESSAGES.blank);
      return;
    }

    if (controls.name.invalid) {
      this.toast.error(THEME_MESSAGES.invalid);
      return;
    }

    this.themeRegister.register(
      levelId,
      { name: name.trim(), description: description.trim() },
      () => {
        this.form.reset({ levelId });
        this.toast.success(THEME_MESSAGES.registered);
      },
      (error) => this.toast.error(registerErrorMessage(error.status, THEME_MESSAGES))
    );
  }
}
