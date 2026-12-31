interface GameTheme {
  id: number;
  name: string;
  description: string;
  difficultyId: number;
}

export type ThemeDraft = Pick<GameTheme, 'name' | 'description'>;
export type RegisteredTheme = Pick<GameTheme, 'id' | 'name' | 'description'>;
export type ThemeSummary = Pick<GameTheme, 'id' | 'name'>;
export default GameTheme;
