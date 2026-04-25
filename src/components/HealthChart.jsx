import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

function PrettyTooltip({ active, payload, valuePrefix = '', valueSuffix = '' }) {
  if (!active || !payload || !payload.length) return null;
  const v = payload[0].value;
  const label = payload[0].payload.label;
  return (
    <div
      className="px-3 py-2 rounded-lg text-xs"
      style={{
        background: 'rgba(15, 15, 15, 0.94)',
        border: '1px solid rgba(255, 69, 0, 0.55)',
        color: '#fff',
        boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{ color: '#777', fontSize: 10, marginBottom: 2 }}>{label}</div>
      <div className="mono-num font-semibold" style={{ color: '#FF8C00' }}>
        {valuePrefix}{typeof v === 'number' ? v.toLocaleString(undefined, { maximumFractionDigits: 2 }) : v}{valueSuffix}
      </div>
    </div>
  );
}

export default function HealthChart({
  data,
  gradientId = 'orangeFill',
  valuePrefix = '',
  valueSuffix = '',
  yDomain,
}) {
  if (!data || data.length < 2) return null;

  return (
    <div style={{ width: '100%', height: 180 }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 8, bottom: 0, left: -12 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF4500" stopOpacity={0.65} />
              <stop offset="100%" stopColor="#FF4500" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: '#666', fontSize: 10 }}
            stroke="rgba(255,255,255,0.06)"
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: '#666', fontSize: 10 }}
            stroke="rgba(255,255,255,0.06)"
            tickLine={false}
            axisLine={false}
            domain={yDomain}
            width={36}
          />
          <Tooltip
            content={<PrettyTooltip valuePrefix={valuePrefix} valueSuffix={valueSuffix} />}
            cursor={{ stroke: '#FF4500', strokeOpacity: 0.4, strokeDasharray: '3 3' }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#FF8C00"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 5, fill: '#FF4500', stroke: '#fff', strokeWidth: 1.5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
