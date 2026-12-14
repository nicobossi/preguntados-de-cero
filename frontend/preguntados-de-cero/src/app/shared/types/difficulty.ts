import GameTheme from './gameTheme';

interface Difficulty {
  id: number,
  level: number
  themes: GameTheme[]
}

/** Nivel sin sus tematicas (lo que devuelven /api/difficulty y /api/difficulty/add). */
export type LevelSummary = Pick<Difficulty, 'id' | 'level'>;

export default Difficulty;
