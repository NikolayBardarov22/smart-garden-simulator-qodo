import type { Plant } from '../types';
import PlantCard from './PlantCard';
import styles from './Garden.module.css';

type History = Record<number, { moisture: number[]; light: number[] }>;

interface Props {
  plants: Plant[];
  history: History;
  onRemove: (id: number) => void;
  onWater: (id: number) => void;
  onLight: (id: number) => void;
}

export default function Garden({ plants, history, onRemove, onWater, onLight }: Props) {
  if (!plants.length) {
    return <div className={styles.empty}>No plants yet. Add some from the control panel.</div>;
  }
  return (
    <div className={styles.grid}>
      {plants.map(p => (
        <PlantCard
          key={p.id}
          plant={p}
          history={history[p.id] || { moisture: [], light: [] }}
          onRemove={() => onRemove(p.id)}
          onWater={() => onWater(p.id)}
          onLight={() => onLight(p.id)}
        />
      ))}
    </div>
  );
}
