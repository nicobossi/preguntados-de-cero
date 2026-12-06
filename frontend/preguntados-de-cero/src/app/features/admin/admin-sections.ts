import { ADMIN_LEVEL_URL } from '@/app/shared/routes/routes';

export interface AdminSection {
  label: string;
  path?: string;
  disabled?: boolean;
}

/** Secciones de la barra de navegacion del panel. Las deshabilitadas todavia no tienen pantalla. */
export const ADMIN_SECTIONS: AdminSection[] = [
  { label: 'Nivel', path: ADMIN_LEVEL_URL },
  { label: 'Tematica', disabled: true },
  { label: 'Pregunta', disabled: true },
];
