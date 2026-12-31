import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { Question } from '@/app/shared/types/question';
import { environment } from '@/environments/environment';

export interface QuestionOptionDraft {
  text: string;
  isCorrect: boolean;
}

export interface QuestionDraft {
  text: string;
  options: QuestionOptionDraft[];
}

@Injectable()
export class QuestionRegisterService {
  private httpClient = inject(HttpClient);
  private loadService = inject(LoadStateService<Question>);
  private url = environment.apiBackendUrl + '/api/question/add';

  register(
    themeId: number,
    question: QuestionDraft,
    onSuccess: () => void,
    onError: (error: HttpErrorResponse) => void,
  ): void {
    this.loadService.handleResponse(
      () => this.httpClient.post<Question>(`${this.url}/${themeId}`, question),
      onSuccess,
      onError,
    );
  }

  get getIsLoading(): boolean {
    return this.loadService.getIsLoading;
  }
}
