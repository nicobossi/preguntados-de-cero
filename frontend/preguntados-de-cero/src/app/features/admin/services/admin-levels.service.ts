import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { LevelSummary } from '@/app/shared/types/difficulty';
import { environment } from '@/environments/environment';

/** Niveles registrados, para los desplegables del panel (Tematica y, mas adelante, Pregunta). */
@Injectable()
export class AdminLevelsService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<LevelSummary[]>);
  private url = environment.apiBackendUrl + '/api/difficulty';

  /** Si falla, LoadStateService navega a la pantalla de error del servidor. */
  getAll(onSuccess: (levels: LevelSummary[]) => void): void {
    this.loadService.handleResponse(
      () => this.httpClient.get<LevelSummary[]>(this.url),
      onSuccess
    );
  }
}
