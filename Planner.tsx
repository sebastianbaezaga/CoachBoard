import { useMemo, useState } from 'react';
import { DRILLS } from '../data/drills';
import { useBoard } from '../store';
import { CATEGORIES, LEVELS, type Category, type Level } from '../types';
import { detectFocus, generatePlan } from './generate';
import { DrillCard } from '../drills/DrillLibrary';

const FOCUSABLE = CATEGORIES.filter((c) => c !== 'Calentamiento' && c !== 'Vuelta a la calma');

export default function Planner() {
  const custom = useBoard((s) => s.customDrills);
  const [text, setText] = useState('');
  const [focus, setFocus] = useState<Category[]>(['Tiro', 'Defensa']);
  const [duration, setDuration] = useState(90);
  const [level, setLevel] = useState<Level>('Intermedio');
  const [players, setPlayers] = useState(10);
  const [intensity, setIntensity] = useState<1 | 2 | 3>(2);
  const [seed, setSeed] = useState(7);

  const plan = useMemo(
    () => generatePlan([...custom, ...DRILLS], { duration, focus, level, players, intensity, seed }),
    [custom, duration, focus, level, players, intensity, seed],
  );

  const toggle = (c: Category) => setFocus((f) => (f.includes(c) ? f.filter((x) => x !== c) : [...f, c]));
  const interpret = () => {
    const f = detectFocus(text);
    if (f.length) setFocus(f);
    setSeed(Date.now());
  };

  let t = 0;
  const equipment = [...new Set(plan.flatMap((b) => b.drill.equipment))];

  return (
    <div className="page planner">
      <section className="no-print">
        <h2>¿Qué quieres trabajar hoy?</h2>
        <div className="ask">
          <input
            placeholder='Ej: "mejorar el tiro tras bote y la defensa del pick and roll"'
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && interpret()}
          />
          <button className="primary" onClick={interpret}>Sugerir</button>
        </div>
        <div className="chips">
          {FOCUSABLE.map((c) => (
            <button key={c} className={focus.includes(c) ? 'on' : ''} onClick={() => toggle(c)}>{c}</button>
          ))}
        </div>
        <div className="row">
          <label>Duración
            <select value={duration} onChange={(e) => setDuration(+e.target.value)}>
              {[45, 60, 75, 90, 105, 120].map((m) => <option key={m} value={m}>{m} min</option>)}
            </select>
          </label>
          <label>Nivel
            <select value={level} onChange={(e) => setLevel(e.target.value as Level)}>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
          <label>Jugadores
            <input type="number" min={1} max={30} value={players} onChange={(e) => setPlayers(Math.max(1, +e.target.value))} />
          </label>
          <label>Intensidad
            <select value={intensity} onChange={(e) => setIntensity(+e.target.value as 1 | 2 | 3)}>
              <option value={1}>Baja (recuperación)</option><option value={2}>Media</option><option value={3}>Alta (precompetición)</option>
            </select>
          </label>
          <button onClick={() => setSeed(Date.now())}>↻ Otra propuesta</button>
          <button onClick={() => window.print()}>🖨 Imprimir</button>
        </div>
      </section>

      <section>
        <h2>Sesión propuesta · {duration} min · {players} jugadores · {level}</h2>
        <div className="timeline">
          {plan.map((b, i) => {
            const from = t;
            t += b.minutes;
            return (
              <div key={i} className={`block ph-${b.phase.split(' ')[0].toLowerCase()}`}>
                <div className="time">
                  <b>{from}′–{t}′</b>
                  <span>{b.minutes} min</span>
                  <small>{b.phase}</small>
                </div>
                <DrillCard d={b.drill} />
              </div>
            );
          })}
        </div>
        {equipment.length > 0 && <p className="muted"><b>Material necesario:</b> {equipment.join(' · ')}</p>}
      </section>
    </div>
  );
}
