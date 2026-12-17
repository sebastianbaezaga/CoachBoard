export type CourtType = 'full' | 'half' | 'blank';
export type TokenKind = 'offense' | 'defense' | 'ball' | 'cone' | 'coach';

export interface Token {
  id: string;
  kind: TokenKind;
  x: number;
  y: number;
  label: string;
}

export type DrawTool = 'pen' | 'cut' | 'pass' | 'dribble' | 'screen';
export type Tool = 'select' | DrawTool | 'eraser';

export interface Drawing {
  id: string;
  tool: DrawTool;
  points: number[];
  color: string;
}

export interface Frame {
  id: string;
  tokens: Token[];
  drawings: Drawing[];
}

export interface Play {
  id: string;
  name: string;
  court: CourtType;
  frames: Frame[];
  updatedAt: number;
}

export const CATEGORIES = [
  'Calentamiento',
  'Manejo de balón',
  'Tiro',
  'Pase',
  'Finalización',
  'Defensa',
  'Rebote',
  'Transición',
  'Juego reducido',
  'Táctico',
  'Físico',
  'Vuelta a la calma',
] as const;
export type Category = (typeof CATEGORIES)[number];

export const LEVELS = ['Formativo', 'Intermedio', 'Avanzado'] as const;
export type Level = (typeof LEVELS)[number];

export interface Drill {
  id: string;
  name: string;
  category: Category;
  level: Level;
  minPlayers: number;
  duration: number; // minutos sugeridos
  intensity: 1 | 2 | 3;
  court: 'full' | 'half' | 'any';
  equipment: string[];
  description: string;
  steps: string[];
  keys: string[]; // puntos clave para el entrenador
  custom?: boolean;
}
