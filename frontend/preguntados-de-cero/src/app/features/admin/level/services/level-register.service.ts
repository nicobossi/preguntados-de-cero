import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import Difficulty from '@/app/shared/types/difficulty';
import { environment } from '@/environments/environment';

type RegisteredLevel = Pick<Difficulty, 'id' | 'level'>;

@Injectable()
export class LevelRegisterService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<RegisteredLevel>);
  private url = environment.apiBackendUrl + '/api/difficulty/add';

  register(
    level: number,
    onSuccess: () => void,
    onError: (error: HttpErrorResponse) => void
  ): void {
    this.loadService.handleResponse(
      () => this.httpClient.post<RegisteredLevel>(this.url, { level }),
      onSuccess,
      onError
    );
  }

  get getIsLoading(): boolean {
    return this.loadService.getIsLoading;
  }
}
