import { useEffect, useRef, useState } from 'react';
import { Group, Layer, Stage } from 'react-konva';
import type Konva from 'konva';
import { useBoard } from '../store';
import { getGeometry, pathLength, polar, simplify, uid } from '../geometry';
import type { CourtType, DrawTool, Token, TokenKind, Tool } from '../types';
import { Court } from './Court';
import { DrawingShape, TokenShape } from './Shapes';

const DRAW_TOOLS: DrawTool[] = ['pen', 'cut', 'pass', 'dribble', 'screen'];
const TOOLS: { id: Tool; label: string; icon: string }[] = [
  { id: 'select', label: 'Mover', icon: '✋' },
  { id: 'cut', label: 'Corte', icon: '➝' },
  { id: 'pass', label: 'Pase', icon: '⇢' },
  { id: 'dribble', label: 'Bote', icon: '〰' },
  { id: 'screen', label: 'Bloqueo', icon: '⊣' },
  { id: 'pen', label: 'Lápiz', icon: '✎' },
  { id: 'eraser', label: 'Borrar', icon: '⌫' },
];
const COLORS = ['#111827', '#1d4ed8', '#dc2626', '#16a34a', '#f59e0b', '#ffffff'];
const COURTS: { id: CourtType; label: string }[] = [
  { id: 'full', label: 'Cancha completa' },
  { id: 'half', label: 'Media / 3x3' },
  { id: 'blank', label: 'En blanco' },
];
const ADD: { kind: TokenKind; label: string }[] = [
  { kind: 'offense', label: '● Ataque' },
  { kind: 'defense', label: '● Defensa' },
  { kind: 'ball', label: '◍ Balón' },
  { kind: 'cone', label: '▲ Cono' },
  { kind: 'coach', label: '■ Entrenador' },
];

export default function Board() {
  const s = useBoard();
  const g = getGeometry(s.court);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<Konva.Stage>(null);
  const [width, setWidth] = useState(900);
  const [draft, setDraft] = useState<number[] | null>(null);
  const [anim, setAnim] = useState<Token[] | null>(null);
  const stopRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const el = wrapRef.current!;
    const ro = new ResizeObserver((e) => setWidth(e[0].contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        useBoard.getState().undo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scale = width / g.W;
  const frame = s.frames[s.current] ?? s.frames[0];
  const isDraw = (DRAW_TOOLS as Tool[]).includes(s.tool);
  const playing = anim !== null;

  const pointer = () => {
    const p = stageRef.current?.getPointerPosition();
    return p ? { x: p.x / scale, y: p.y / scale } : null;
  };

  const onDown = () => {
    if (!isDraw || playing) return;
    const p = pointer();
    if (p) setDraft([p.x, p.y]);
  };
  const onMove = () => {
    if (!draft) return;
    const p = pointer();
    if (!p) return;
    const n = draft.length;
    if (Math.hypot(p.x - draft[n - 2], p.y - draft[n - 1]) > 4) setDraft([...draft, p.x, p.y]);
  };
  const onUp = () => {
    if (!draft) return;
    if (draft.length >= 4 && pathLength(draft) > 15) {
      const points = s.tool === 'pen' ? draft : simplify(draft, 6);
      s.addDrawing({ id: uid(), tool: s.tool as DrawTool, points, color: s.color });
    }
    setDraft(null);
  };

  const addToken = (kind: TokenKind) => {
    const count = frame.tokens.filter((t) => t.kind === kind).length;
    const side = kind === 'defense' ? 1 : -1;
    const p = s.court === 'blank' ? { x: 200 + count * 60, y: kind === 'defense' ? 420 : 320 } : polar(s.court, 4 + side * 1.2, -50 + count * 25);
    s.addToken(kind, p.x, p.y);
    s.setTool('select');
  };

  const play = () => {
    const { frames } = useBoard.getState();
    if (frames.length < 2) return;
    stopRef.current = false;
    let i = useBoard.getState().current >= frames.length - 1 ? 0 : useBoard.getState().current;
    s.goTo(i);
    const step = () => {
      if (stopRef.current || i >= frames.length - 1) {
        setAnim(null);
        return;
      }
      const a = frames[i].tokens;
      const b = frames[i + 1].tokens;
      const start = performance.now();
      const dur = 1200;
      const tick = (now: number) => {
        if (stopRef.current) return setAnim(null);
        const k = Math.min(1, (now - start) / dur);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        setAnim(
          b.map((tb) => {
            const ta = a.find((t) => t.id === tb.id);
            return ta ? { ...tb, x: ta.x + (tb.x - ta.x) * e, y: ta.y + (tb.y - ta.y) * e } : tb;
          }),
        );
        if (k < 1) rafRef.current = requestAnimationFrame(tick);
        else {
          i++;
          useBoard.getState().goTo(i);
          setTimeout(step, 400);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    };
    setAnim(frames[i].tokens);
    setTimeout(step, 300);
  };
  const stop = () => {
    stopRef.current = true;
    cancelAnimationFrame(rafRef.current);
    setAnim(null);
  };

  const exportPng = () => {
    const uri = stageRef.current?.toDataURL({ pixelRatio: 2 / scale });
    if (!uri) return;
    const a = document.createElement('a');
    a.href = uri;
    a.download = `${(s.playName || 'jugada').replace(/[^\w-]+/g, '_')}-paso${s.current + 1}.png`;
    a.click();
  };

  const tokens = anim ?? frame.tokens;
  const H = g.H * scale;

  return (
    <div className="board-page">
      <aside className="panel">
        <section>
          <h3>Superficie</h3>
          <div className="seg">
            {COURTS.map((c) => (
              <button key={c.id} className={s.court === c.id ? 'on' : ''} onClick={() => s.setCourt(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </section>
        <section>
          <h3>Agregar</h3>
          <div className="grid2">
            {ADD.map((a) => (
              <button key={a.kind} className={`add ${a.kind}`} onClick={() => addToken(a.kind)}>
                {a.label}
              </button>
            ))}
          </div>
          <div className="grid2 mt">
            <button onClick={() => s.applyPreset(5)}>Formación 5 vs 5</button>
            <button onClick={() => s.applyPreset(3)}>Formación 3 vs 3</button>
          </div>
        </section>
        <section>
          <h3>Herramientas</h3>
          <div className="tools">
            {TOOLS.map((t) => (
              <button key={t.id} className={s.tool === t.id ? 'on' : ''} onClick={() => s.setTool(t.id)} title={t.label}>
                <span className="ico">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
          <div className="colors">
            {COLORS.map((c) => (
              <button key={c} className={`sw ${s.color === c ? 'on' : ''}`} style={{ background: c }} onClick={() => s.setColor(c)} aria-label={c} />
            ))}
          </div>
          <div className="grid2 mt">
            <button onClick={s.undo}>↶ Deshacer</button>
            <button onClick={s.clearDrawings}>Borrar trazos</button>
            <button className="danger" onClick={() => confirm('¿Limpiar este paso?') && s.clearFrame()}>
              Limpiar paso
            </button>
            <button onClick={exportPng}>⤓ PNG</button>
          </div>
        </section>
        <section>
          <h3>Jugada</h3>
          <input placeholder="Nombre (ej. Horns flare)" value={s.playName} onChange={(e) => s.setPlayName(e.target.value)} />
          <div className="grid2 mt">
            <button className="primary" onClick={s.savePlay}>
              Guardar
            </button>
            <button onClick={() => confirm('¿Empezar una jugada nueva? Lo no guardado se pierde.') && s.newPlay()}>Nueva</button>
          </div>
          <ul className="plays">
            {s.savedPlays.map((p) => (
              <li key={p.id} className={p.id === s.playId ? 'on' : ''}>
                <button className="link" onClick={() => s.loadPlay(p.id)}>
                  {p.name} <small>· {p.frames.length} pasos</small>
                </button>
                <button className="x" onClick={() => confirm(`¿Eliminar "${p.name}"?`) && s.deletePlay(p.id)}>
                  ✕
                </button>
              </li>
            ))}
            {!s.savedPlays.length && <li className="muted">Aún no hay jugadas guardadas.</li>}
          </ul>
        </section>
      </aside>

      <div className="board-main">
        <div ref={wrapRef} className={`stage-wrap tool-${s.tool}`}>
          <Stage
            ref={stageRef}
            width={width}
            height={H}
            scaleX={scale}
            scaleY={scale}
            onMouseDown={onDown}
            onTouchStart={onDown}
            onMouseMove={onMove}
            onTouchMove={onMove}
            onMouseUp={onUp}
            onTouchEnd={onUp}
            onMouseLeave={onUp}
          >
            <Layer listening={false}>
              <Court type={s.court} />
            </Layer>
            <Layer listening={s.tool === 'eraser'}>
              {frame.drawings.map((d) => (
                <DrawingShape key={d.id} d={d} onClick={s.tool === 'eraser' ? () => s.removeDrawing(d.id) : undefined} />
              ))}
              {draft && <DrawingShape d={{ id: 'draft', tool: s.tool as DrawTool, points: s.tool === 'pen' ? draft : simplify(draft, 6), color: s.color }} />}
            </Layer>
            <Layer listening={!isDraw}>
              {tokens.map((t) => (
                <Group
                  key={t.id}
                  x={t.x}
                  y={t.y}
                  draggable={s.tool === 'select' && !playing}
                  dragBoundFunc={(pos) => ({ x: Math.max(0, Math.min(width, pos.x)), y: Math.max(0, Math.min(H, pos.y)) })}
                  onDragEnd={(e) => s.moveToken(t.id, e.target.x(), e.target.y())}
                  onClick={() => s.tool === 'eraser' && s.removeToken(t.id)}
                  onTap={() => s.tool === 'eraser' && s.removeToken(t.id)}
                  onMouseEnter={(e) => {
                    const c = e.target.getStage()?.container();
                    if (c && s.tool === 'select') c.style.cursor = 'grab';
                  }}
                  onMouseLeave={(e) => {
                    const c = e.target.getStage()?.container();
                    if (c) c.style.cursor = '';
                  }}
                >
                  <TokenShape t={t} />
                </Group>
              ))}
            </Layer>
          </Stage>
        </div>

        <div className="frames">
          <span className="muted">Pasos:</span>
          {s.frames.map((f, i) => (
            <button key={f.id} className={i === s.current ? 'on' : ''} onClick={() => !playing && s.goTo(i)}>
              {i + 1}
            </button>
          ))}
          <button onClick={s.addFrame} disabled={playing} title="Duplica el paso actual para mover jugadores">
            + Paso
          </button>
          <button onClick={() => confirm('¿Eliminar este paso?') && s.deleteFrame()} disabled={playing}>
            Eliminar paso
          </button>
          <span className="spacer" />
          {playing ? (
            <button className="primary" onClick={stop}>
              ■ Detener
            </button>
          ) : (
            <button className="primary" onClick={play} disabled={s.frames.length < 2}>
              ▶ Animar jugada
            </button>
          )}
        </div>
        <p className="hint">
          Consejo: coloca a los jugadores, dibuja los movimientos y pulsa <b>+ Paso</b>. En el nuevo paso arrastra a cada jugador a su
          destino; luego <b>Animar jugada</b> reproduce la secuencia. Ctrl+Z deshace.
        </p>
      </div>
    </div>
  );
}
