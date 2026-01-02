
'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { lesson: "Lesson 2", codes: 10 },
  { lesson: "Lesson 3", codes: 20 },
  { lesson: "Lesson 4", codes: 30 },
  { lesson: "Lesson 5", codes: 40 },
  { lesson: "Lesson 6", codes: 50 },
];

const chartConfig = {
  codes: {
    label: 'Alpha Codes Mastered',
    color: 'hsl(var(--chart-2))',
  },
};

export function CodesLearnedChart() {
  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <ResponsiveContainer>
        <BarChart
            data={chartData}
            margin={{ top: 20, right: 20, left: -20, bottom: 0 }}
        >
          <CartesianGrid vertical={false} stroke="hsl(var(--border) / 0.2)" />
          <XAxis
            dataKey="lesson"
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
            domain={[0, 'dataMax + 5']}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideIndicator />}
          />
          <Bar dataKey="codes" fill="var(--color-codes)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
