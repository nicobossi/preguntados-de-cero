import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { SessionService } from '@/app/core/services/session/session.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { UnsavedChangesService } from '@/app/core/services/unsaved-changes/unsaved-changes.service';
import { PillButton } from '@/app/shared/components/pill-button/pill-button';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { isNaturalNumber } from '@/app/shared/utils/natural-number';
import { LEVEL_MESSAGES, registerErrorMessage } from './level-messages';
import { LevelRegisterService } from './services/level-register.service';

@Component({
  selector: 'app-admin-level',
  imports: [TextField, PillButton],
  templateUrl: './admin-level.html',
  styleUrl: './admin-level.css',
})
export class AdminLevel {
  private levelRegister = inject(LevelRegisterService);
  private toast = inject(ToastService);
  private session = inject(SessionService);
  private unsavedChanges = inject(UnsavedChangesService);

  protected level = signal('');
  protected submitting = signal(false);
  protected canSubmit = computed(() => this.level().trim().length > 0 && !this.submitting());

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

  protected register(event: Event) {
    event.preventDefault();

    const value = this.level().trim();
    if (!this.canSubmit()) return;

    if (!isNaturalNumber(value)) {
      this.toast.error(LEVEL_MESSAGES.invalid);
      return;
    }

    this.submitting.set(true);
    this.levelRegister
      .register(Number(value))
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          this.level.set('');
          this.toast.success(LEVEL_MESSAGES.registered);
        },
        error: (error: HttpErrorResponse) => this.onRegisterError(error),
      });
  }

  private onRegisterError(error: HttpErrorResponse) {
    if (error.status === HttpStatusCode.Unauthorized) {
      this.session.expire();
    } else {
      this.toast.error(registerErrorMessage(error.status));
    }
  }
}
