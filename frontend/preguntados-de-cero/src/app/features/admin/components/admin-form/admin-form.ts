import { Component, output } from '@angular/core';

/**
 * Estructura comun de las pantallas de carga del panel:
 * bloque de color con forma de elipse (campos) + zona inferior (boton principal).
 *
 * Uso:
 *   <app-admin-form (submitted)="...">
 *     ...campos...                     -> bloque de color
 *     <app-pill-button actions ... />  -> zona inferior
 *   </app-admin-form>
 *
 * El color sale de --section-accent (clases accent-* de styles.css) y cada pantalla
 * puede ajustar el bloque con --admin-hero-* (ver admin-form.css).
 */
@Component({
  selector: 'app-admin-form',
  imports: [],
  templateUrl: './admin-form.html',
  styleUrl: './admin-form.css',
})
export class AdminForm {
  submitted = output();

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.submitted.emit();
  }
}
