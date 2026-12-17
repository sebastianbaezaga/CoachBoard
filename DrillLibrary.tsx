import { useMemo, useState } from 'react';
import { DRILLS } from '../data/drills';
import { useBoard } from '../store';
import { CATEGORIES, LEVELS, type Category, type Drill, type Level } from '../types';
import { uid } from '../geometry';

const INT = ['', 'Baja', 'Media', 'Alta'];

export function DrillCard({ d, onDelete }: { d: Drill; onDelete?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`card ${open ? 'open' : ''}`}>
      <header onClick={() => setOpen(!open)}>
        <div>
          <span className="tag">{d.category}</span>
          {d.custom && <span className="tag mine">Propio</span>}
          <h4>{d.name}</h4>
          <p className="muted small">
            {d.level} · {d.duration} min · intensidad {INT[d.intensity]} · mín. {d.minPlayers} jug.
          </p>
        </div>
        <span className="chev">{open ? '−' : '+'}</span>
      </header>
      <p>{d.description}</p>
      {open && (
        <div className="detail">
          {d.steps.length > 0 && (
            <>
              <h5>Desarrollo</h5>
              <ol>{d.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            </>
          )}
          {d.keys.length > 0 && (
            <>
              <h5>Puntos clave</h5>
              <ul>{d.keys.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </>
          )}
          {d.equipment.length > 0 && <p className="small muted">Material: {d.equipment.join(', ')}</p>}
          {onDelete && (
            <button className="danger small-btn" onClick={onDelete}>
              Eliminar ejercicio
            </button>
          )}
        </div>
      )}
    </article>
  );
}

export default function DrillLibrary() {
  const custom = useBoard((s) => s.customDrills);
  const add = useBoard((s) => s.addCustomDrill);
  const del = useBoard((s) => s.deleteCustomDrill);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Category | ''>('');
  const [lvl, setLvl] = useState<Level | ''>('');
  const [form, setForm] = useState(false);

  const list = useMemo(() => {
    const t = q.toLowerCase();
    return [...custom, ...DRILLS].filter(
      (d) =>
        (!cat || d.category === cat) &&
        (!lvl || d.level === lvl) &&
        (!t || `${d.name} ${d.description} ${d.keys.join(' ')}`.toLowerCase().includes(t)),
    );
  }, [q, cat, lvl, custom]);

  return (
    <div className="page">
      <div className="filters">
        <input placeholder="Buscar ejercicio…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value as Category | '')}>
          <option value="">Todas las categorías</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={lvl} onChange={(e) => setLvl(e.target.value as Level | '')}>
          <option value="">Todos los niveles</option>
          {LEVELS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="primary" onClick={() => setForm(!form)}>
          {form ? 'Cerrar' : '+ Nuevo ejercicio'}
        </button>
      </div>
      {form && (
        <NewDrill
          onSave={(d) => {
            add(d);
            setForm(false);
          }}
        />
      )}
      <p className="muted small">{list.length} ejercicios</p>
      <div className="cards">
        {list.map((d) => (
          <DrillCard key={d.id} d={d} onDelete={d.custom ? () => confirm('¿Eliminar?') && del(d.id) : undefined} />
        ))}
      </div>
    </div>
  );
}

function NewDrill({ onSave }: { onSave: (d: Drill) => void }) {
  const [f, setF] = useState({
    name: '', category: 'Tiro' as Category, level: 'Formativo' as Level, duration: 10, minPlayers: 1,
    intensity: 2 as 1 | 2 | 3, description: '', steps: '', keys: '', equipment: '',
  });
  const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);
  return (
    <form
      className="newdrill"
      onSubmit={(e) => {
        e.preventDefault();
        if (!f.name.trim()) return;
        onSave({
          id: uid(), custom: true, name: f.name.trim(), category: f.category, level: f.level, duration: f.duration,
          minPlayers: f.minPlayers, intensity: f.intensity, court: 'any', description: f.description,
          steps: lines(f.steps), keys: lines(f.keys), equipment: f.equipment.split(',').map((x) => x.trim()).filter(Boolean),
        });
      }}
    >
      <input required placeholder="Nombre del ejercicio" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <div className="row">
        <select value={f.category} onChange={(e) => setF({ ...f, category: e.target.value as Category })}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={f.level} onChange={(e) => setF({ ...f, level: e.target.value as Level })}>
          {LEVELS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label>Min <input type="number" min={2} value={f.duration} onChange={(e) => setF({ ...f, duration: +e.target.value })} /></label>
        <label>Jug. <input type="number" min={1} value={f.minPlayers} onChange={(e) => setF({ ...f, minPlayers: +e.target.value })} /></label>
        <select value={f.intensity} onChange={(e) => setF({ ...f, intensity: +e.target.value as 1 | 2 | 3 })}>
          <option value={1}>Intensidad baja</option><option value={2}>Media</option><option value={3}>Alta</option>
        </select>
      </div>
      <textarea placeholder="Descripción" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
      <textarea placeholder="Desarrollo (un paso por línea)" value={f.steps} onChange={(e) => setF({ ...f, steps: e.target.value })} />
      <textarea placeholder="Puntos clave (uno por línea)" value={f.keys} onChange={(e) => setF({ ...f, keys: e.target.value })} />
      <input placeholder="Material (separado por comas)" value={f.equipment} onChange={(e) => setF({ ...f, equipment: e.target.value })} />
      <button className="primary">Guardar ejercicio</button>
    </form>
  );
}
