import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { SelectField } from '@/app/shared/components/select-field/select-field';
import { StepNav } from '@/app/shared/components/step-nav/step-nav';
import { AdminForm } from '../components/admin-form/admin-form';
import { ThemeFields } from '../components/theme-fields/theme-fields';
import { AdminLevelsService } from '../services/admin-levels.service';
import { ThemeRegisterService } from '../services/theme-register.service';
import { createThemeDetailsForm, hasThemeDetails } from '../utils/theme-details';
import { trackDraft } from '../utils/track-draft';
import { THEME_MESSAGES } from './theme-messages';

@Component({
  selector: 'app-admin-theme',
  imports: [AdminForm, SelectField, ThemeFields, StepNav, PillButton],
  providers: [AdminLevelsService, ThemeRegisterService, LoadStateService],
  host: { class: 'accent-blue', '[class.is-details-step]': 'isDetailsStep()' },
  templateUrl: './admin-theme.html',
  styleUrl: './admin-theme.css',
})
export class AdminTheme {
  private themeRegister = inject(ThemeRegisterService);
  private toast = inject(ToastService);
  protected levels = inject(AdminLevelsService);

  protected readonly messages = THEME_MESSAGES;

  protected form = new FormGroup({
    levelId: new FormControl<number | null>(null, Validators.required),
    details: createThemeDetailsForm(),
  });
  protected isDetailsStep = signal(false);

  constructor() {
    this.levels.load();
    trackDraft(this.form, () => (this.hasDraft ? THEME_MESSAGES.unsaved : null));
  }

  private get hasDraft(): boolean {
    const { name, description } = this.form.controls.details.getRawValue();
    return !!(name || description);
  }

  protected get canSubmit(): boolean {
    return (
      this.isDetailsStep() &&
      hasThemeDetails(this.form.controls.details.getRawValue()) &&
      !this.themeRegister.getIsLoading
    );
  }

  protected goToDetails() {
    if (this.form.controls.levelId.invalid) {
      this.toast.error(THEME_MESSAGES.levelRequired);
      return;
    }
    this.toast.dismiss();
    this.isDetailsStep.set(true);
  }

  protected goToLevel() {
    this.toast.dismiss();
    this.isDetailsStep.set(false);
  }

  protected register() {
    const levelId = this.form.controls.levelId.value;
    if (!this.canSubmit || levelId === null) return;

    this.themeRegister.register(levelId, this.form.controls.details, () => {
      this.form.reset({ levelId });
      this.toast.success(THEME_MESSAGES.registered);
    });
  }
}
