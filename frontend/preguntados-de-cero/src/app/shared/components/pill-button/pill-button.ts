import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  selector: 'app-pill-button',
  imports: [],
  templateUrl: './pill-button.html',
  styleUrl: './pill-button.css',
})
export class PillButton {
  label = input.required<string>();
  disabled = input(false);
  type = input<'button' | 'submit'>('submit');
  compact = input(false, { transform: booleanAttribute });
  secondary = input(false, { transform: booleanAttribute });
}
