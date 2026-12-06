import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error';

export interface ToastData {
  id: number;
  type: ToastType;
  title: string;
  message: string;
}

const TOAST_DURATION_MS = 4000;

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private current = signal<ToastData | null>(null);
  private nextId = 0;
  private timer?: ReturnType<typeof setTimeout>;

  readonly toast = this.current.asReadonly();

  success(message: string, title = 'Hecho') {
    this.show('success', title, message);
  }

  error(message: string, title = 'Error') {
    this.show('error', title, message);
  }

  dismiss() {
    clearTimeout(this.timer);
    this.current.set(null);
  }

  private show(type: ToastType, title: string, message: string) {
    clearTimeout(this.timer);
    this.current.set({ id: this.nextId++, type, title, message });
    this.timer = setTimeout(() => this.dismiss(), TOAST_DURATION_MS);
  }
}
