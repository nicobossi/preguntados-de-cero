import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { finalize, Observable } from 'rxjs';
import { NavegateService } from '../navegate/navegate.services';

@Injectable({
  providedIn: 'root'
})
export class LoadStateService<T> {

  private isLoading = signal<boolean>(false);
  private navegate = inject(NavegateService);

  handleResponse(
    execute: () => Observable<T>,
    save: (data: T) => void,
    onError: (error: HttpErrorResponse) => void = () => this.navegate.goErrorLoad()
  ) {
    this.isLoading.set(true);

    execute()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({ next: save, error: onError });
  }

  get getIsLoading(): boolean {
    return this.isLoading();
  }
}
