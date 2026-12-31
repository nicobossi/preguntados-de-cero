import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { ToastService } from '@/app/core/services/toast/toast.service';
import { RegisteredTheme } from '@/app/shared/types/gameTheme';
import { registerErrorMessage } from '@/app/shared/utils/register-error-message';
import { environment } from '@/environments/environment';
import { THEME_MESSAGES } from '../theme/theme-messages';
import { ThemeDetailsForm } from '../utils/theme-details';

@Injectable()
export class ThemeRegisterService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<RegisteredTheme>);
  private toast = inject(ToastService);
  private url = environment.apiBackendUrl + '/api/theme/add';

  register(
    levelId: number,
    details: ThemeDetailsForm,
    onSuccess: (theme: RegisteredTheme) => void,
  ): void {
    const { name, description } = details.controls;

    if (name.hasError('blank') || description.hasError('blank')) {
      this.toast.error(THEME_MESSAGES.blank);
      return;
    }

    if (details.invalid) {
      this.toast.error(THEME_MESSAGES.invalid);
      return;
    }

    const theme = { name: name.value.trim(), description: description.value.trim() };

    this.loadService.handleResponse(
      () => this.httpClient.post<RegisteredTheme>(`${this.url}/${levelId}`, theme),
      onSuccess,
      (error) => this.toast.error(registerErrorMessage(error.status, THEME_MESSAGES)),
    );
  }

  get getIsLoading(): boolean {
    return this.loadService.getIsLoading;
  }
}
