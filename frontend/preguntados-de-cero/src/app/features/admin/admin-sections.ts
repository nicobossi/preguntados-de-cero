import { ADMIN_LEVEL_URL, ADMIN_THEME_URL } from '@/app/shared/routes/routes';

/** Clases globales (styles.css) con la paleta de cada seccion. */
export type AdminAccent = 'accent-lilac' | 'accent-blue';

export interface AdminSection {
  label: string;
  accent: AdminAccent;
  path?: string;
  disabled?: boolean;
}

/** Secciones de la barra de navegacion del panel. Las deshabilitadas todavia no tienen pantalla. */
export const ADMIN_SECTIONS: AdminSection[] = [
  { label: 'Nivel', accent: 'accent-lilac', path: ADMIN_LEVEL_URL },
  { label: 'Tematica', accent: 'accent-blue', path: ADMIN_THEME_URL },
  { label: 'Pregunta', accent: 'accent-lilac', disabled: true },
];
