import type { Plant } from '../types';
import styles from './PlantCard.module.css';
import Sparkline from './Sparkline';

interface Props {
  plant: Plant;
  history: { moisture: number[]; light: number[] };
  onRemove: () => void;
  onWater: () => void;
  onLight: () => void;
}

function levelColor(v: number) {
  if (v >= 60) return 'var(--ok)';
  if (v >= 30) return 'var(--warn)';
  return 'var(--danger)';
}

export default function PlantCard({ plant, history, onRemove, onWater, onLight }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.title}>
          <div className={styles.avatar}>{plant.name.slice(0, 1)}</div>
          <div>
            <div className={styles.name}>{plant.name}</div>
            <div className={styles.sub}>ID #{plant.id}</div>
          </div>
        </div>
        <div className={styles.actions}>
          <button className="btn small" onClick={onWater}>Water</button>
          <button className="btn small" onClick={onLight}>Light</button>
          <button className="btn btnDanger small" onClick={onRemove}>Remove</button>
        </div>
      </div>

      <div className={styles.row}>
        <span className={styles.metric}>Moisture</span>
        <span className={styles.value} style={{ color: levelColor(plant.moistureLevel) }}>{plant.moistureLevel}%</span>
      </div>
      <div className={styles.progress}>
        <div className={styles.progressInner} style={{ width: `${plant.moistureLevel}%`, background: levelColor(plant.moistureLevel) }} />
      </div>
      <div className={styles.chartRow}>
        <Sparkline data={history.moisture} color="var(--ok)" fill="rgba(6,214,160,0.12)" />
      </div>

      <div className={styles.row}>
        <span className={styles.metric}>Light</span>
        <span className={styles.value} style={{ color: levelColor(plant.lightLevel) }}>{plant.lightLevel}%</span>
      </div>
      <div className={styles.progress}>
        <div className={styles.progressInner} style={{ width: `${plant.lightLevel}%`, background: levelColor(plant.lightLevel) }} />
      </div>
      <div className={styles.chartRow}>
        <Sparkline data={history.light} color="var(--accent)" fill="rgba(91,192,190,0.12)" />
      </div>
    </div>
  );
}
