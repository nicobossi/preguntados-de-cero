import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { SelectOption } from '@/app/shared/components/select-field/select-field';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { LevelSummary } from '@/app/shared/types/difficulty';
import { environment } from '@/environments/environment';

@Injectable()
export class AdminLevelsService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<LevelSummary[]>);
  private url = environment.apiBackendUrl + '/api/difficulty';

  readonly levelOptions = signal<SelectOption<number>[]>([]);

  load(): void {
    this.loadService.handleResponse(
      () => this.httpClient.get<LevelSummary[]>(this.url),
      (levels: LevelSummary[]) =>
        this.levelOptions.set(levels.map(({ id, level }) => ({ value: id, label: String(level) }))),
    );
  }
}
