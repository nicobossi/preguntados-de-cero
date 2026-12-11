interface GameTheme {
  id: number,
  name: string,
  description: string,
  difficultyId: number
}

/** Lo que se envia para registrar una tematica (el nivel viaja en la URL). */
export type ThemeDraft = Pick<GameTheme, 'name' | 'description'>;

/** Lo que devuelve el backend al registrar una tematica. */
export type RegisteredTheme = Pick<GameTheme, 'id' | 'name' | 'description'>;

export default GameTheme;
