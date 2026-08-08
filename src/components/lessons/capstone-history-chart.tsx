'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartConfig = {
  score: {
    label: 'Capstone Score (%)',
    color: 'hsl(var(--chart-1))',
  },
};

export function CapstoneHistoryChart({ attempts }: { attempts: Array<{ score: number; completedAt: string }> }) {
  const chartData = [...attempts]
    .reverse()
    .map((a, i) => ({ attempt: `#${i + 1}`, score: a.score }));

  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="hsl(var(--border) / 0.2)" />
          <XAxis
            dataKey="attempt"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
            domain={[0, 100]}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideIndicator />} />
          <Bar dataKey="score" fill="var(--color-score)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
