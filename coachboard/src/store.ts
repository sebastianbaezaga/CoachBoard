import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CourtType, Drawing, Drill, Frame, Play, Token, TokenKind, Tool } from './types';
import { presetPositions, uid } from './geometry';

const emptyFrame = (): Frame => ({ id: uid(), tokens: [], drawings: [] });

interface BoardState {
  court: CourtType;
  frames: Frame[];
  current: number;
  tool: Tool;
  color: string;
  past: Frame[][];
  playName: string;
  playId: string | null;
  savedPlays: Play[];
  customDrills: Drill[];

  setCourt: (c: CourtType) => void;
  setTool: (t: Tool) => void;
  setColor: (c: string) => void;
  addToken: (kind: TokenKind, x: number, y: number) => void;
  moveToken: (id: string, x: number, y: number) => void;
  removeToken: (id: string) => void;
  addDrawing: (d: Drawing) => void;
  removeDrawing: (id: string) => void;
  clearDrawings: () => void;
  clearFrame: () => void;
  applyPreset: (n: 3 | 5) => void;
  undo: () => void;
  addFrame: () => void;
  deleteFrame: () => void;
  goTo: (i: number) => void;
  setPlayName: (n: string) => void;
  newPlay: () => void;
  savePlay: () => void;
  loadPlay: (id: string) => void;
  deletePlay: (id: string) => void;
  addCustomDrill: (d: Drill) => void;
  deleteCustomDrill: (id: string) => void;
}

function nextLabel(tokens: Token[], kind: TokenKind) {
  if (kind === 'offense' || kind === 'defense') {
    const used = new Set(tokens.filter((t) => t.kind === kind).map((t) => t.label.replace('X', '')));
    let n = 1;
    while (used.has(String(n))) n++;
    return kind === 'defense' ? `X${n}` : String(n);
  }
  return kind === 'coach' ? 'C' : '';
}

export const useBoard = create<BoardState>()(
  persist(
    (set, get) => {
      /** Modifica el paso actual guardando historial para deshacer. */
      const edit = (fn: (f: Frame) => Frame) =>
        set((s) => ({
          past: [...s.past.slice(-49), s.frames],
          frames: s.frames.map((f, i) => (i === s.current ? fn(f) : f)),
        }));

      return {
        court: 'full',
        frames: [emptyFrame()],
        current: 0,
        tool: 'select',
        color: '#111827',
        past: [],
        playName: '',
        playId: null,
        savedPlays: [],
        customDrills: [],

        setCourt: (court) => set({ court }),
        setTool: (tool) => set({ tool }),
        setColor: (color) => set({ color }),

        addToken: (kind, x, y) =>
          edit((f) => ({ ...f, tokens: [...f.tokens, { id: uid(), kind, x, y, label: nextLabel(f.tokens, kind) }] })),
        moveToken: (id, x, y) =>
          edit((f) => ({ ...f, tokens: f.tokens.map((t) => (t.id === id ? { ...t, x, y } : t)) })),
        removeToken: (id) => edit((f) => ({ ...f, tokens: f.tokens.filter((t) => t.id !== id) })),
        addDrawing: (d) => edit((f) => ({ ...f, drawings: [...f.drawings, d] })),
        removeDrawing: (id) => edit((f) => ({ ...f, drawings: f.drawings.filter((d) => d.id !== id) })),
        clearDrawings: () => edit((f) => ({ ...f, drawings: [] })),
        clearFrame: () => edit((f) => ({ ...f, tokens: [], drawings: [] })),

        applyPreset: (n) => {
          const p = presetPositions(get().court, n);
          const tokens: Token[] = [
            ...p.offense.map((q, i) => ({ id: uid(), kind: 'offense' as const, ...q, label: String(i + 1) })),
            ...p.defense.map((q, i) => ({ id: uid(), kind: 'defense' as const, ...q, label: `X${i + 1}` })),
            { id: uid(), kind: 'ball' as const, ...p.ball, label: '' },
          ];
          edit((f) => ({ ...f, tokens, drawings: [] }));
        },

        undo: () =>
          set((s) => {
            if (!s.past.length) return s;
            const frames = s.past[s.past.length - 1];
            return { frames, past: s.past.slice(0, -1), current: Math.min(s.current, frames.length - 1) };
          }),

        addFrame: () =>
          set((s) => {
            const cur = s.frames[s.current];
            const copy: Frame = { id: uid(), tokens: cur.tokens.map((t) => ({ ...t })), drawings: [] };
            const frames = [...s.frames.slice(0, s.current + 1), copy, ...s.frames.slice(s.current + 1)];
            return { frames, current: s.current + 1, past: [...s.past.slice(-49), s.frames] };
          }),
        deleteFrame: () =>
          set((s) => {
            if (s.frames.length === 1) return { frames: [emptyFrame()], current: 0, past: [...s.past, s.frames] };
            const frames = s.frames.filter((_, i) => i !== s.current);
            return { frames, current: Math.max(0, s.current - 1), past: [...s.past.slice(-49), s.frames] };
          }),
        goTo: (current) => set({ current }),

        setPlayName: (playName) => set({ playName }),
        newPlay: () => set({ frames: [emptyFrame()], current: 0, playName: '', playId: null, past: [] }),
        savePlay: () =>
          set((s) => {
            const id = s.playId ?? uid();
            const play: Play = {
              id,
              name: s.playName.trim() || `Jugada ${s.savedPlays.length + 1}`,
              court: s.court,
              frames: s.frames,
              updatedAt: Date.now(),
            };
            const others = s.savedPlays.filter((p) => p.id !== id);
            return { playId: id, playName: play.name, savedPlays: [play, ...others] };
          }),
        loadPlay: (id) =>
          set((s) => {
            const p = s.savedPlays.find((x) => x.id === id);
            if (!p) return s;
            return { court: p.court, frames: p.frames, current: 0, playId: p.id, playName: p.name, past: [] };
          }),
        deletePlay: (id) =>
          set((s) => ({
            savedPlays: s.savedPlays.filter((p) => p.id !== id),
            playId: s.playId === id ? null : s.playId,
          })),

        addCustomDrill: (d) => set((s) => ({ customDrills: [d, ...s.customDrills] })),
        deleteCustomDrill: (id) => set((s) => ({ customDrills: s.customDrills.filter((d) => d.id !== id) })),
      };
    },
    {
      name: 'coachboard-v1',
      partialize: (s) => ({
        court: s.court,
        frames: s.frames,
        current: s.current,
        playName: s.playName,
        playId: s.playId,
        savedPlays: s.savedPlays,
        customDrills: s.customDrills,
      }),
    },
  ),
);
