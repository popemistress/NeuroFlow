
'use client';

import { TrendingUp } from 'lucide-react';
import { Pie, PieChart, Cell } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { name: 'Untapped Potential', value: 95, fill: 'hsl(var(--chart-4))' },
  { name: 'Active Skill', value: 5, fill: 'hsl(var(--chart-1))' },
];

const chartConfig = {
  potential: {
    label: 'Potential',
  },
};

export function PotentialChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-full w-full"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius="70%"
          strokeWidth={2}
          stroke="hsl(var(--background))"
        >
            {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}
