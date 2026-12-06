import { Component, computed, inject } from '@angular/core';
import { ToastService } from '@/app/core/services/toast/toast.service';

@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  protected service = inject(ToastService);

  // Lista de 0 o 1 elemento: con `track id` cada toast nuevo recrea el nodo y repite la animacion.
  protected visible = computed(() => {
    const toast = this.service.toast();
    return toast ? [toast] : [];
  });
}
