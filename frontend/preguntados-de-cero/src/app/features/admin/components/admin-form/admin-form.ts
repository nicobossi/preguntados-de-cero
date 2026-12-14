import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

/**
 * Estructura comun de las pantallas de carga del panel:
 * bloque de color con forma de elipse (campos) + zona inferior (boton principal).
 *
 * Uso:
 *   <app-admin-form [form]="form" (submitted)="...">
 *     ...campos...                     -> bloque de color
 *     <app-pill-button actions ... />  -> zona inferior
 *   </app-admin-form>
 *
 * El color sale de --section-accent (clases accent-* de styles.css) y cada pantalla
 * puede ajustar el bloque con --admin-hero-* (ver admin-form.css).
 */
@Component({
  selector: 'app-admin-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-form.html',
  styleUrl: './admin-form.css',
})
export class AdminForm {
  form = input.required<FormGroup>();
  submitted = output();
}
