import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { UnsavedChangesService } from '@/app/core/services/unsaved-changes/unsaved-changes.service';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { SelectField, SelectOption } from '@/app/shared/components/select-field/select-field';
import { StepNav } from '@/app/shared/components/step-nav/step-nav';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { LevelSummary } from '@/app/shared/types/difficulty';
import { registerErrorMessage } from '@/app/shared/utils/register-error-message';
import {
  isValidThemeName,
  THEME_DESCRIPTION_MAX_LENGTH,
  THEME_NAME_MAX_LENGTH,
} from '@/app/shared/utils/theme-name';
import { AdminForm } from '../components/admin-form/admin-form';
import { AdminLevelsService } from '../services/admin-levels.service';
import { ThemeRegisterService } from './services/theme-register.service';
import { THEME_MESSAGES } from './theme-messages';

type Step = 1 | 2;

@Component({
  selector: 'app-admin-theme',
  imports: [AdminForm, SelectField, TextField, StepNav, PillButton],
  providers: [AdminLevelsService, ThemeRegisterService, LoadStateService],
  host: { class: 'accent-blue', '[class.is-details-step]': 'step() === 2' },
  templateUrl: './admin-theme.html',
  styleUrl: './admin-theme.css',
})
export class AdminTheme {
  private themeRegister = inject(ThemeRegisterService);
  private toast = inject(ToastService);
  private unsavedChanges = inject(UnsavedChangesService);

  protected readonly messages = THEME_MESSAGES;
  protected readonly nameMaxLength = THEME_NAME_MAX_LENGTH;
  protected readonly descriptionMaxLength = THEME_DESCRIPTION_MAX_LENGTH;

  protected step = signal<Step>(1);
  protected levelId = signal<number | null>(null);
  protected name = signal('');
  protected description = signal('');

  private levels = signal<LevelSummary[]>([]);
  protected levelOptions = computed<SelectOption<number>[]>(() =>
    this.levels().map(({ id, level }) => ({ value: id, label: String(level) }))
  );

  /** Valores sin trim: un campo con solo espacios igual habilita "Registrar" para poder avisar el error. */
  private hasDraft = computed(() => this.name().length > 0 || this.description().length > 0);
  protected canSubmit = computed(
    () =>
      this.step() === 2 &&
      this.name().length > 0 &&
      this.description().length > 0 &&
      !this.themeRegister.getIsLoading
  );

  constructor() {
    inject(AdminLevelsService).getAll((levels) => this.levels.set(levels));

    effect(() => {
      if (this.hasDraft()) {
        this.unsavedChanges.warnWith(THEME_MESSAGES.unsaved);
      } else {
        this.unsavedChanges.clear();
      }
    });

    inject(DestroyRef).onDestroy(() => {
      this.unsavedChanges.clear();
      this.toast.dismiss();
    });
  }

  protected onLevelChange(levelId: number | null) {
    this.levelId.set(levelId);
    this.toast.dismiss();
  }

  protected onNameChange(value: string) {
    this.name.set(value);
    this.toast.dismiss();
  }

  protected onDescriptionChange(value: string) {
    this.description.set(value);
    this.toast.dismiss();
  }

  protected goToDetails() {
    if (this.levelId() === null) {
      this.toast.error(THEME_MESSAGES.levelRequired);
      return;
    }
    this.toast.dismiss();
    this.step.set(2);
  }

  /** Los valores del 2° paso quedan en las signals, asi que se conservan al volver. */
  protected goToLevel() {
    this.toast.dismiss();
    this.step.set(1);
  }

  protected register() {
    const levelId = this.levelId();
    if (!this.canSubmit() || levelId === null) return;

    const name = this.name().trim();
    const description = this.description().trim();

    if (!name || !description) {
      this.toast.error(THEME_MESSAGES.blank);
      return;
    }

    if (!isValidThemeName(name)) {
      this.toast.error(THEME_MESSAGES.invalid);
      return;
    }

    this.themeRegister.register(
      levelId,
      { name, description },
      () => {
        this.name.set('');
        this.description.set('');
        this.toast.success(THEME_MESSAGES.registered);
      },
      (error) => this.toast.error(registerErrorMessage(error.status, THEME_MESSAGES))
    );
  }
}
