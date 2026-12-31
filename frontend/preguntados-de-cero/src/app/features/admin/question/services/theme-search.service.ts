import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { RegisteredTheme } from '@/app/shared/types/gameTheme';
import { SpringPage } from '@/app/shared/types/page';
import { environment } from '@/environments/environment';

/** Busqueda paginada de tematicas de un nivel, por coincidencia parcial del nombre. */
@Injectable()
export class ThemeSearchService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<SpringPage<RegisteredTheme>>);
  private url = environment.apiBackendUrl + '/api/theme/search';

  search(
    levelId: number,
    name: string,
    page: number,
    pageSize: number,
    onSuccess: (result: SpringPage<RegisteredTheme>) => void,
  ): void {
    const params = { difficultyId: levelId, name, page, size: pageSize };

    this.loadService.handleResponse(
      () => this.httpClient.get<SpringPage<RegisteredTheme>>(this.url, { params }),
      onSuccess,
    );
  }
}
