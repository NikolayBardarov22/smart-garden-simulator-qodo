interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  fill?: string;
}

export default function Sparkline({ data, width = 180, height = 36, color = '#5bc0be', strokeWidth = 2, fill = 'none' }: SparklineProps) {
  if (!data || data.length < 2) {
    return <svg width={width} height={height}></svg>;
  }
  const max = 100; // known scale
  const min = 0;
  const stepX = width / (data.length - 1);
  const points = data.map((v, i) => {
    const x = i * stepX;
    const y = height - ((v - min) / (max - min)) * height;
    return `${x},${y}`;
  }).join(' ');

  let areaPath: string | null = null;
  if (fill !== 'none') {
    const first = `0,${height}`;
    const last = `${width},${height}`;
    areaPath = [first, points, last].join(' ');
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {areaPath && (
        <polyline points={areaPath} fill={fill} stroke="none" />
      )}
      <polyline points={points} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
