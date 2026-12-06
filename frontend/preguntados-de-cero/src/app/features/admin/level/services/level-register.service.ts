import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Difficulty from '@/app/shared/types/difficulty';
import { environment } from '@/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LevelRegisterService {
  private httpClient = inject(HttpClient);
  private url = environment.apiBackendUrl + '/api/difficulty/add';

  register(level: number): Observable<Pick<Difficulty, 'id' | 'level'>> {
    return this.httpClient.post<Pick<Difficulty, 'id' | 'level'>>(this.url, { level });
  }
}
