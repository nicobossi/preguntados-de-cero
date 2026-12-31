import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { ConfirmModal } from '@/app/shared/components/confirm-modal/confirm-modal';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { SelectField } from '@/app/shared/components/select-field/select-field';
import { StepNav } from '@/app/shared/components/step-nav/step-nav';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { ThemeSummary } from '@/app/shared/types/gameTheme';
import { basicText } from '@/app/shared/utils/basic-text';
import { registerErrorMessage } from '@/app/shared/utils/register-error-message';
import { notBlank } from '@/app/shared/utils/validators';
import { AdminForm } from '../components/admin-form/admin-form';
import { ThemeFields } from '../components/theme-fields/theme-fields';
import { AdminLevelsService } from '../services/admin-levels.service';
import { ThemeRegisterService } from '../services/theme-register.service';
import { THEME_MESSAGES } from '../theme/theme-messages';
import { createThemeDetailsForm, hasThemeDetails } from '../utils/theme-details';
import { trackDraft } from '../utils/track-draft';
import { ResponseField } from './components/response-field/response-field';
import { ThemeCombobox } from './components/theme-combobox/theme-combobox';
import { QUESTION_MESSAGES } from './question-messages';
import {
  createInitialResponses,
  createResponseForm,
  MAX_RESPONSES,
  MIN_RESPONSES,
  QUESTION_MAX_LENGTH,
  ResponseForm,
} from './question-rules';
import { QuestionDraft, QuestionRegisterService } from './services/question-register.service';

type Step = 1 | 2 | 3 | 4;

@Component({
  selector: 'app-admin-question',
  imports: [
    AdminForm,
    SelectField,
    TextField,
    ThemeFields,
    ThemeCombobox,
    ResponseField,
    StepNav,
    PillButton,
    ConfirmModal,
  ],
  providers: [AdminLevelsService, ThemeRegisterService, QuestionRegisterService, LoadStateService],
  host: { class: 'accent-periwinkle' },
  templateUrl: './admin-question.html',
  styleUrl: './admin-question.css',
})
export class AdminQuestion {
  private themeRegister = inject(ThemeRegisterService);
  private questionRegister = inject(QuestionRegisterService);
  private toast = inject(ToastService);
  private injector = inject(Injector);
  protected levels = inject(AdminLevelsService);

  protected readonly messages = QUESTION_MESSAGES;
  protected readonly questionMaxLength = QUESTION_MAX_LENGTH;
  protected readonly minResponses = MIN_RESPONSES;

  protected form = new FormGroup({
    levelId: new FormControl<number | null>(null),
    themeQuery: new FormControl('', { nonNullable: true }),
    theme: new FormControl<ThemeSummary | null>(null),
    newTheme: createThemeDetailsForm(),
    question: new FormControl('', {
      nonNullable: true,
      validators: [notBlank, basicText(QUESTION_MAX_LENGTH)],
    }),
    responses: new FormArray(createInitialResponses()),
  });

  protected step = signal<Step>(1);
  protected creatingTheme = signal(false);
  protected pendingRemoval = signal<number | null>(null);

  private responseFields = viewChildren(ResponseField, { read: ElementRef });

  constructor() {
    this.levels.load();
    trackDraft(this.form, () => this.draftWarning);

    // Cambiar de nivel invalida la tematica elegida: no pertenece al nuevo nivel
    this.form.controls.levelId.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.form.controls.theme.setValue(null, { emitEvent: false });
      this.form.controls.themeQuery.setValue('', { emitEvent: false });
    });
  }

  protected get responses(): FormArray<ResponseForm> {
    return this.form.controls.responses;
  }

  protected get isFill(): boolean {
    return this.step() === 4 || this.creatingTheme();
  }

  protected get canAddResponse(): boolean {
    return this.responses.length < MAX_RESPONSES;
  }

  protected get canAddTheme(): boolean {
    return (
      hasThemeDetails(this.form.controls.newTheme.getRawValue()) && !this.themeRegister.getIsLoading
    );
  }

  protected get canSubmit(): boolean {
    return (
      this.step() === 4 &&
      !!this.form.controls.theme.value &&
      this.responses.controls.every((response) => !!response.controls.text.value) &&
      this.responses.controls.some((response) => response.controls.isCorrect.value) &&
      !this.questionRegister.getIsLoading
    );
  }

  /** Primero la tematica en curso (paso 2), despues la pregunta y sus respuestas. */
  private get draftWarning(): string | null {
    const { name, description } = this.form.controls.newTheme.getRawValue();
    if (name || description) return THEME_MESSAGES.unsaved;

    const hasQuestionDraft =
      !!this.form.controls.question.value ||
      this.responses.controls.some((response) => !!response.controls.text.value);

    return hasQuestionDraft ? QUESTION_MESSAGES.unsaved : null;
  }

  protected goBack() {
    this.goTo((this.step() - 1) as Step);
  }

  protected goForward() {
    const error = this.forwardError();
    if (error) {
      this.toast.error(error);
      return;
    }
    this.goTo((this.step() + 1) as Step);
  }

  /** Motivo por el que no se puede avanzar desde el paso actual, o null si se puede. */
  private forwardError(): string | null {
    switch (this.step()) {
      case 1:
        return this.form.controls.levelId.value === null ? this.messages.levelRequired : null;
      case 2:
        return this.form.controls.theme.value === null ? this.messages.themeRequired : null;
      case 3:
        return this.form.controls.question.hasError('blank')
          ? this.messages.questionRequired
          : null;
      default:
        return null;
    }
  }

  private goTo(step: Step) {
    this.toast.dismiss();
    this.step.set(step);
  }

  protected openThemeForm() {
    this.toast.dismiss();
    this.creatingTheme.set(true);
  }

  protected cancelThemeForm() {
    this.form.controls.newTheme.reset();
    this.creatingTheme.set(false);
    this.toast.dismiss();
  }

  protected addTheme() {
    const levelId = this.form.controls.levelId.value;
    if (!this.canAddTheme || levelId === null) return;

    const newTheme = this.form.controls.newTheme;
    this.themeRegister.register(levelId, newTheme, (theme) => {
      this.form.controls.theme.setValue({ id: theme.id, name: theme.name });
      this.form.controls.themeQuery.setValue(theme.name, { emitEvent: false });
      newTheme.reset();
      this.creatingTheme.set(false);
      this.goTo(3);
      this.toast.success(THEME_MESSAGES.registeredInLevel);
    });
  }

  protected addResponse() {
    if (!this.canAddResponse) return;

    this.responses.push(createResponseForm());
    afterNextRender(
      () =>
        this.responseFields()
          .at(-1)
          ?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' }),
      { injector: this.injector },
    );
  }

  /** Solo una respuesta puede ser la correcta: marcar una desmarca las demas. */
  protected onCorrectChange(index: number, checked: boolean) {
    if (!checked) return;

    this.responses.controls.forEach((response, i) =>
      response.controls.isCorrect.setValue(i === index),
    );
  }

  protected askRemoveResponse(index: number) {
    this.pendingRemoval.set(index);
  }

  protected cancelRemoveResponse() {
    this.pendingRemoval.set(null);
  }

  protected removeResponse() {
    const index = this.pendingRemoval();
    if (index === null) return;

    this.responses.removeAt(index);
    this.pendingRemoval.set(null);
  }

  protected register() {
    const theme = this.form.controls.theme.value;
    if (!this.canSubmit || !theme) return;

    const { question } = this.form.controls;
    if (
      question.hasError('blank') ||
      this.responses.controls.some((r) => r.controls.text.hasError('blank'))
    ) {
      this.toast.error(this.messages.blank);
      return;
    }

    if (question.invalid) {
      this.toast.error(this.messages.invalid);
      return;
    }

    this.questionRegister.register(
      theme.id,
      this.questionDraft(),
      () => {
        this.resetQuestion();
        this.goTo(3);
        this.toast.success(this.messages.registered);
      },
      (error) => this.toast.error(registerErrorMessage(error.status, this.messages)),
    );
  }

  private questionDraft(): QuestionDraft {
    return {
      text: this.form.controls.question.value.trim(),
      options: this.responses.controls.map((response) => ({
        text: response.controls.text.value.trim(),
        isCorrect: response.controls.isCorrect.value,
      })),
    };
  }

  /** Limpia la pregunta y las respuestas; nivel y tematica se conservan para cargar otra. */
  private resetQuestion() {
    this.form.controls.question.reset();
    this.responses.clear();
    createInitialResponses().forEach((response) => this.responses.push(response));
  }
}
