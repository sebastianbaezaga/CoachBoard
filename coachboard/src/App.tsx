import { useState } from 'react';
import Board from './board/Board';
import DrillLibrary from './drills/DrillLibrary';
import Planner from './planner/Planner';

const TABS = [
  { id: 'board', label: 'Pizarra' },
  { id: 'drills', label: 'Ejercicios' },
  { id: 'planner', label: 'Planificador' },
] as const;
type Tab = (typeof TABS)[number]['id'];

export default function App() {
  const [tab, setTab] = useState<Tab>('board');
  return (
    <div className="app">
      <header className="top no-print">
        <div className="brand">
          <span className="logo">🏀</span> CoachBoard
        </div>
        <nav>
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {tab === 'board' && <Board />}
        {tab === 'drills' && <DrillLibrary />}
        {tab === 'planner' && <Planner />}
      </main>
    </div>
  );
}
