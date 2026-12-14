import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { RegisteredTheme, ThemeDraft } from '@/app/shared/types/gameTheme';
import { environment } from '@/environments/environment';

@Injectable()
export class ThemeRegisterService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<RegisteredTheme>);
  private url = environment.apiBackendUrl + '/api/theme/add';

  register(
    levelId: number,
    theme: ThemeDraft,
    onSuccess: () => void,
    onError: (error: HttpErrorResponse) => void
  ): void {
    this.loadService.handleResponse(
      () => this.httpClient.post<RegisteredTheme>(`${this.url}/${levelId}`, theme),
      onSuccess,
      onError
    );
  }

  get getIsLoading(): boolean {
    return this.loadService.getIsLoading;
  }
}
