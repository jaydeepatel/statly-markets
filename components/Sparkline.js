import { AreaChart, Area, ResponsiveContainer } from "recharts";

export default function Sparkline({ data }) {
  // Ensure data is always an array
  const safeData = Array.isArray(data) ? data : [];

  if (safeData.length === 0) return null;

  // Clean invalid values
  const cleanData = safeData
    .filter((d) => d && d.price !== null && d.price !== undefined)
    .map((d) => ({ price: Number(d.price) }));

  if (cleanData.length < 2) return null;

  const positive =
    cleanData[cleanData.length - 1].price >= cleanData[0].price;
  const color = positive ? "#16a34a" : "#dc2626"; // Tailwind green/red

  const gradientId = `grad-${color}-${Math.random()
    .toString(36)
    .substring(2, 7)}`;

  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart
        data={cleanData}
        margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.4} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          dot={false}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}