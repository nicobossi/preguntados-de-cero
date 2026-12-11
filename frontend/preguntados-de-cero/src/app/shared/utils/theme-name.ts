export const THEME_NAME_MAX_LENGTH = 50;
export const THEME_DESCRIPTION_MAX_LENGTH = 150;

/**
 * Letras (con tildes, dieresis y ñ), numeros, espacios y . , : - _ ( ) & ¿ ? ¡ !
 * Debe coincidir con el @Pattern de ThemeRequestDTO en el backend.
 */
const THEME_NAME_PATTERN = /^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ0-9 .,:_()&¿?¡!-]+$/;

export function isValidThemeName(value: string): boolean {
  return value.length <= THEME_NAME_MAX_LENGTH && THEME_NAME_PATTERN.test(value);
}
