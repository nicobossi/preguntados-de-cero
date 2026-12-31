import { ADMIN_MESSAGES } from '../admin-messages';

export const THEME_MESSAGES = {
  ...ADMIN_MESSAGES,
  invalid: 'La Tematica solo admite letras, números, espacios y puntuación básica (. , : - _ & ? !).',
  duplicated: 'Ya existe la Tematica ingresada en el Nivel seleccionado',
  registered: 'La tematica fue registrada exitosamente',
  registeredInLevel: 'La Tematica fue registrada exitosamente en el Nivel seleccionado',
  unexpected: 'No pudimos registrar la tematica. Intentá de nuevo en unos minutos.',
  unsaved: 'Tenes una Tematica sin registrar, si salis ahora se perderá.',
} as const;
