import type { Category, Drill, Level } from '../types';
import { LEVELS } from '../types';

export interface PlanInput {
  duration: number;
  focus: Category[];
  level: Level;
  players: number;
  intensity: 1 | 2 | 3;
  seed: number;
}

export interface Block {
  phase: 'Calentamiento' | 'Parte principal' | 'Juego' | 'Vuelta a la calma';
  drill: Drill;
  minutes: number;
}

const KEYWORDS: [RegExp, Category][] = [
  [/tiro|lanzam|triple|tirar|encest|punter/i, 'Tiro'],
  [/bote|manejo|dribl|control de bal/i, 'Manejo de balón'],
  [/pase|pasar|circulaci/i, 'Pase'],
  [/defen|presi[oó]n|ayuda|rotaci/i, 'Defensa'],
  [/rebote|box.?out/i, 'Rebote'],
  [/contraataque|transici|r[aá]pido|correr/i, 'Transición'],
  [/bandeja|finaliz|entrada|penetra|aro/i, 'Finalización'],
  [/jugada|sistema|t[aá]ctic|pick|bloqueo|saque|ofensiv/i, 'Táctico'],
  [/f[ií]sic|resisten|condici|salto|velocidad|fuerza/i, 'Físico'],
  [/3x3|3 ?vs ?3|partido|juego|competi/i, 'Juego reducido'],
];

/** Interpreta lo que escribe el entrenador ("quiero mejorar el tiro y la defensa"). */
export function detectFocus(text: string): Category[] {
  const out = new Set<Category>();
  for (const [re, c] of KEYWORDS) if (re.test(text)) out.add(c);
  return [...out];
}

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

export function generatePlan(all: Drill[], inp: PlanInput): Block[] {
  const rand = rng(inp.seed);
  const lvl = LEVELS.indexOf(inp.level);
  const pool = all.filter((d) => d.minPlayers <= inp.players && LEVELS.indexOf(d.level) <= lvl);

  const score = (d: Drill) =>
    (LEVELS.indexOf(d.level) === lvl ? 2 : 0) - Math.abs(d.intensity - inp.intensity) + rand() * 2.5;
  const pick = (cat: Category, n: number, used: Set<string>) =>
    pool
      .filter((d) => d.category === cat && !used.has(d.id))
      .sort((a, b) => score(b) - score(a))
      .slice(0, n);

  const used = new Set<string>();
  const blocks: Block[] = [];

  const warm = Math.max(8, Math.round(inp.duration * 0.13));
  const cool = Math.max(5, Math.round(inp.duration * 0.07));
  const wantsGame = inp.players >= 4 && inp.duration >= 45;
  const game = wantsGame ? Math.round(inp.duration * 0.22) : 0;
  let main = inp.duration - warm - cool - game;

  // Calentamiento
  const w = pick('Calentamiento', warm >= 12 ? 2 : 1, used);
  w.forEach((d) => used.add(d.id));
  w.forEach((d, i) => blocks.push({ phase: 'Calentamiento', drill: d, minutes: split(warm, w.length, i) }));

  // Parte principal: repartir el tiempo entre los focos elegidos
  const focus: Category[] = inp.focus.length ? inp.focus : ['Manejo de balón', 'Tiro', 'Defensa'];
  const mainFocus = focus.filter((f) => f !== 'Juego reducido');
  const cats = mainFocus.length ? mainFocus : ['Tiro' as Category];
  const perCat = Math.floor(main / cats.length);
  cats.forEach((cat, ci) => {
    let budget = ci === cats.length - 1 ? main - perCat * (cats.length - 1) : perCat;
    const options = pick(cat, 4, used);
    for (const d of options) {
      if (budget < 5) break;
      const m = Math.min(budget, Math.max(5, d.duration + (budget > d.duration * 2 ? 2 : 0)));
      const real = budget - m < 5 ? budget : m;
      blocks.push({ phase: 'Parte principal', drill: d, minutes: real });
      used.add(d.id);
      budget -= real;
    }
    if (budget > 0 && blocks.length) blocks[blocks.length - 1].minutes += budget;
  });

  // Juego aplicado
  if (game) {
    const gameCat: Category = focus.includes('Táctico') && inp.players >= 5 ? 'Táctico' : 'Juego reducido';
    const g = pick('Juego reducido', 1, used)[0] ?? pick(gameCat, 1, used)[0];
    if (g) blocks.push({ phase: 'Juego', drill: g, minutes: game });
    else main += game;
  }

  // Vuelta a la calma
  const c = pick('Vuelta a la calma', 1, used)[0];
  if (c) blocks.push({ phase: 'Vuelta a la calma', drill: c, minutes: cool });

  // Ajuste final para que el total cuadre exactamente
  const total = blocks.reduce((a, b) => a + b.minutes, 0);
  const diff = inp.duration - total;
  const firstMain = blocks.find((b) => b.phase === 'Parte principal');
  if (firstMain) firstMain.minutes += diff;
  return blocks;
}

function split(total: number, n: number, i: number) {
  const base = Math.floor(total / n);
  return i === n - 1 ? total - base * (n - 1) : base;
}
