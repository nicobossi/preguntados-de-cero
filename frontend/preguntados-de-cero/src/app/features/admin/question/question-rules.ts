import { FormControl, FormGroup } from '@angular/forms';
import { notBlank } from '@/app/shared/utils/validators';

export const QUESTION_MAX_LENGTH = 250;
export const RESPONSE_MAX_LENGTH = 150;
export const MIN_RESPONSES = 2;
export const MAX_RESPONSES = 4;

export function createResponseForm() {
  return new FormGroup({
    text: new FormControl('', { nonNullable: true, validators: notBlank }),
    isCorrect: new FormControl(false, { nonNullable: true }),
  });
}

export type ResponseForm = ReturnType<typeof createResponseForm>;

export const createInitialResponses = () =>
  Array.from({ length: MIN_RESPONSES }, () => createResponseForm());
