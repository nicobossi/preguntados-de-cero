import { Component, input, output } from '@angular/core';

/** Flechas "<-" / "->" para moverse entre los pasos de un formulario. */
@Component({
  selector: 'app-step-nav',
  imports: [],
  templateUrl: './step-nav.html',
  styleUrl: './step-nav.css',
})
export class StepNav {
  canGoBack = input(true);
  canGoForward = input(true);
  back = output();
  forward = output();
}
