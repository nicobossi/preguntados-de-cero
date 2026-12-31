import { Component, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TextField } from '@/app/shared/components/text-field/text-field';
import { RESPONSE_MAX_LENGTH, ResponseForm } from '../../question-rules';

/** Una respuesta de la pregunta: texto, marca de "Opcion correcta" y boton para quitarla si es extra. */
@Component({
  selector: 'app-response-field',
  imports: [ReactiveFormsModule, TextField],
  templateUrl: './response-field.html',
  styleUrl: './response-field.css',
})
export class ResponseField {
  group = input.required<ResponseForm>();
  index = input.required<number>();
  removable = input(false);
  correctChange = output<boolean>();
  remove = output();

  protected readonly maxLength = RESPONSE_MAX_LENGTH;

  protected onCorrectChange(event: Event) {
    this.correctChange.emit((event.target as HTMLInputElement).checked);
  }
}
