import styles from './ControlPanel.module.css';

interface Props {
  autoWater: boolean;
  autoLight: boolean;
  moistureThreshold: number;
  lightThreshold: number;
  evaporationFactor: number;
  lightDecayFactor: number;
  onToggleAutoWater: (v: boolean) => void;
  onToggleAutoLight: (v: boolean) => void;
  onChangeMoistureThreshold: (v: number) => void;
  onChangeLightThreshold: (v: number) => void;
  onChangeEvaporation: (v: number) => void;
  onChangeLightDecay: (v: number) => void;
}

export default function ControlPanel(props: Props) {
  const {
    autoWater, autoLight,
    moistureThreshold, lightThreshold,
    evaporationFactor, lightDecayFactor,
    onToggleAutoWater, onToggleAutoLight,
    onChangeMoistureThreshold, onChangeLightThreshold,
    onChangeEvaporation, onChangeLightDecay,
  } = props;

  return (
    <div className={styles.panel}>
      <div className={styles.row}>
        <label className={styles.label}>
          <input type="checkbox" checked={autoWater} onChange={e => onToggleAutoWater(e.target.checked)} />
          Auto Water below
        </label>
        <input className={styles.slider} type="range" min={0} max={100} value={moistureThreshold} onChange={e => onChangeMoistureThreshold(parseInt(e.target.value))} />
        <span className="badge">{moistureThreshold}%</span>
      </div>
      <div className={styles.row}>
        <label className={styles.label}>
          <input type="checkbox" checked={autoLight} onChange={e => onToggleAutoLight(e.target.checked)} />
          Auto Lights below
        </label>
        <input className={styles.slider} type="range" min={0} max={100} value={lightThreshold} onChange={e => onChangeLightThreshold(parseInt(e.target.value))} />
        <span className="badge">{lightThreshold}%</span>
      </div>

      <hr className="hr" />

      <div className={styles.row}>
        <div className={styles.label}>Evaporation factor</div>
        <input className={styles.slider} type="range" min={0.5} max={2} step={0.1} value={evaporationFactor} onChange={e => onChangeEvaporation(parseFloat(e.target.value))} />
        <span className="badge">x{evaporationFactor.toFixed(1)}</span>
      </div>
      <div className={styles.row}>
        <div className={styles.label}>Light decay factor</div>
        <input className={styles.slider} type="range" min={0.5} max={2} step={0.1} value={lightDecayFactor} onChange={e => onChangeLightDecay(parseFloat(e.target.value))} />
        <span className="badge">x{lightDecayFactor.toFixed(1)}</span>
      </div>

      <div className={styles.hint}>Tips: Increase evaporation to simulate heat; increase light decay to simulate cloudy days.</div>
    </div>
  );
}
