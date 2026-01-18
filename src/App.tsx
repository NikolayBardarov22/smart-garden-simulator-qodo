import { useEffect, useMemo, useRef, useState } from 'react';
import type { Plant } from './types';
import Garden from './components/Garden';
import ControlPanel from './components/ControlPanel';

function clamp(n: number, min = 0, max = 100) { return Math.max(min, Math.min(max, n)); }
function randInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

const initialPlants: Plant[] = [
  { id: 1, name: 'Monstera Deliciosa', moistureLevel: 85, lightLevel: 72 },
  { id: 2, name: 'Fiddle Leaf Fig', moistureLevel: 60, lightLevel: 66 },
  { id: 3, name: 'Snake Plant', moistureLevel: 78, lightLevel: 55 },
  { id: 4, name: 'Peace Lily', moistureLevel: 70, lightLevel: 62 },
];

type HistoryMap = Record<number, { moisture: number[]; light: number[] }>;

export default function App() {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [paused, setPaused] = useState(false);
  const [autoWater, setAutoWater] = useState(true);
  const [autoLight, setAutoLight] = useState(true);

  const [moistureThreshold, setMoistureThreshold] = useState(30);
  const [lightThreshold, setLightThreshold] = useState(40);

  const [evaporationFactor, setEvaporationFactor] = useState(1); // 0.5 - 2
  const [lightDecayFactor, setLightDecayFactor] = useState(1); // 0.5 - 2

  const [history, setHistory] = useState<HistoryMap>(() => {
    const map: HistoryMap = {};
    for (const p of initialPlants) {
      map[p.id] = { moisture: [p.moistureLevel], light: [p.lightLevel] };
    }
    return map;
  });

  const nextIdRef = useRef(initialPlants.length + 1);
  const tickRef = useRef<number | null>(null);
  const HISTORY_MAX = 30;

  useEffect(() => {
    if (tickRef.current) window.clearInterval(tickRef.current);
    tickRef.current = window.setInterval(() => {
      if (paused) return;
      setPlants(prev => {
        const updated = prev.map(p => {
          const moistureDrop = Math.round(randInt(1, 3) * evaporationFactor);
          const lightDrop = Math.round(randInt(2, 5) * lightDecayFactor);
          return {
            ...p,
            moistureLevel: clamp(p.moistureLevel - moistureDrop),
            lightLevel: clamp(p.lightLevel - lightDrop),
          };
        });
        return updated;
      });
    }, 3000);

    return () => { if (tickRef.current) window.clearInterval(tickRef.current); };
  }, [paused, evaporationFactor, lightDecayFactor]);

  // Track history + auto actions
  useEffect(() => {
    setHistory(prev => {
      const next: HistoryMap = { ...prev };
      for (const p of plants) {
        const h = next[p.id] ?? { moisture: [], light: [] };
        h.moisture = [...h.moisture, p.moistureLevel].slice(-HISTORY_MAX);
        h.light = [...h.light, p.lightLevel].slice(-HISTORY_MAX);
        next[p.id] = h;
      }
      return next;
    });

    if (!paused) {
      if (autoWater && plants.some(p => p.moistureLevel <= moistureThreshold)) {
        waterAll();
      }
      if (autoLight && plants.some(p => p.lightLevel <= lightThreshold)) {
        lightsOn();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plants]);

  const avg = useMemo(() => {
    if (!plants.length) return { moisture: 0, light: 0 };
    const moisture = Math.round(plants.reduce((a, p) => a + p.moistureLevel, 0) / plants.length);
    const light = Math.round(plants.reduce((a, p) => a + p.lightLevel, 0) / plants.length);
    return { moisture, light };
  }, [plants]);

  function waterAll() {
    setPlants(ps => ps.map(p => ({ ...p, moistureLevel: 100 })));
  }
  function lightsOn() {
    setPlants(ps => ps.map(p => ({ ...p, lightLevel: 100 })));
  }
  function waterOne(id: number) {
    setPlants(ps => ps.map(p => p.id === id ? { ...p, moistureLevel: 100 } : p));
  }
  function lightOne(id: number) {
    setPlants(ps => ps.map(p => p.id === id ? { ...p, lightLevel: 100 } : p));
  }

  function removePlant(id: number) {
    setPlants(ps => ps.filter(p => p.id !== id));
  }

  function addRandomPlant() {
    const names = ['Aloe Vera', 'Rubber Plant', 'ZZ Plant', 'Spider Plant', 'Pothos', 'Boston Fern'];
    const name = names[randInt(0, names.length - 1)];
    const p: Plant = {
      id: nextIdRef.current++,
      name,
      moistureLevel: randInt(50, 100),
      lightLevel: randInt(50, 100),
    };
    setPlants(ps => [...ps, p]);
    setHistory(h => ({ ...h, [p.id]: { moisture: [p.moistureLevel], light: [p.lightLevel] } }));
  }

  function resetAll() {
    setPlants(initialPlants);
    setHistory(() => {
      const map: HistoryMap = {};
      for (const p of initialPlants) map[p.id] = { moisture: [p.moistureLevel], light: [p.lightLevel] };
      return map;
    });
    nextIdRef.current = initialPlants.length + 1;
  }

  return (
    <div className="appShell">
      <header className="header">
        <div className="headerTitle">
          <span style={{
            display: 'inline-flex', width: 24, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(180deg, var(--accent) 0%, #0ea5a5 100%)', color: '#052b2b', fontWeight: 900
          }}></span>
          <strong>Smart Garden IoT Simulator</strong>
          <span className="badge">Front-end Only</span>
        </div>
      </header>

      <main className="main">
        <section className="panel" style={{ padding: 16 }}>
          <h3 style={{ marginBottom: 12 }}>Control Panel</h3>

          <div className="toolbar" style={{ marginBottom: 12 }}>
            <button className="btn btnPrimary" onClick={waterAll}>Water All Plants</button>
            <button className="btn btnPrimary" onClick={lightsOn}>Turn On Grow Lights</button>
            <button className="btn" onClick={() => setPaused(p => !p)}>{paused ? 'Resume' : 'Pause'} Simulation</button>
            <button className="btn" onClick={addRandomPlant}>Add Random Plant</button>
            <button className="btn btnDanger" onClick={resetAll}>Reset Garden</button>
          </div>

          <ControlPanel
            autoWater={autoWater}
            autoLight={autoLight}
            onToggleAutoWater={setAutoWater}
            onToggleAutoLight={setAutoLight}
            moistureThreshold={moistureThreshold}
            lightThreshold={lightThreshold}
            onChangeMoistureThreshold={setMoistureThreshold}
            onChangeLightThreshold={setLightThreshold}
            evaporationFactor={evaporationFactor}
            lightDecayFactor={lightDecayFactor}
            onChangeEvaporation={setEvaporationFactor}
            onChangeLightDecay={setLightDecayFactor}
          />

          <hr className="hr" />

          <div className="avgStats">
            <div>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div className="label">Average Moisture</div>
                <span className="badge">{avg.moisture}%</span>
              </div>
              <div className="progress" aria-label="Average moisture">
                <div className="progressInner" style={{ width: `${avg.moisture}%`, background: avg.moisture >= 60 ? 'var(--ok)' : avg.moisture >= 30 ? 'var(--warn)' : 'var(--danger)' }} />
              </div>
            </div>
            <div>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div className="label">Average Light</div>
                <span className="badge">{avg.light}%</span>
              </div>
              <div className="progress" aria-label="Average light">
                <div className="progressInner" style={{ width: `${avg.light}%`, background: avg.light >= 60 ? 'var(--ok)' : avg.light >= 30 ? 'var(--warn)' : 'var(--danger)' }} />
              </div>
            </div>
          </div>
        </section>

        <section className="panel" style={{ padding: 16 }}>
          <h3 style={{ marginBottom: 12 }}>Garden</h3>
          <Garden
            plants={plants}
            history={history}
            onRemove={removePlant}
            onWater={waterOne}
            onLight={lightOne}
          />
        </section>
      </main>

      <footer className="footer">
        Simulation ticks every 3s. Auto-actions kick in at thresholds. No backend; all in-memory.
      </footer>
    </div>
  );
}
