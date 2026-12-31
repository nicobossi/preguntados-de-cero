import { ADMIN_MESSAGES } from '../admin-messages';

export const QUESTION_MESSAGES = {
  ...ADMIN_MESSAGES,
  themeRequired: 'Debe seleccionar una Tematica para poder avanzar al siguiente paso',
  questionRequired: 'Debe ingresar una Pregunta para poder avanzar al siguiente paso',
  invalid: 'La Pregunta solo admite letras, números, espacios y puntuación básica (. , : - _ & ? !).',
  duplicated: 'Ya existe la Pregunta ingresada en la combinación de nivel y tematica seleccionada',
  registered: 'La Pregunta y sus respuestas fueron registradas exitosamente',
  unexpected: 'No pudimos registrar la Pregunta. Intentá de nuevo en unos minutos.',
  unsaved: 'Tenes una Pregunta sin registrar, si salis ahora se perderá.',
} as const;
