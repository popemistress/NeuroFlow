
'use client';
import {
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
    { skill: "Association", value: 20 },
    { skill: "Link Method", value: 15 },
    { skill: "Free Association", value: 15 },
    { skill: "Number Codes", value: 25 },
];

const chartConfig = {
  value: {
    label: 'Items Memorized',
    color: 'hsl(var(--chart-1))',
  },
  skill: {
    label: 'Skill',
  },
} 

export function ChallengeChart() {
  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <ResponsiveContainer>
        <RadarChart data={chartData}>
           <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideIndicator />}
          />
          <PolarGrid gridType="circle" stroke="hsl(var(--border) / 0.2)" />
          <PolarAngleAxis dataKey="skill" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
          <PolarRadiusAxis angle={90} domain={[0, 30]} stroke="hsl(var(--border) / 0.2)" />
          <Radar
            name="Ultimate Challenge"
            dataKey="value"
            stroke="hsl(var(--chart-1))"
            fill="hsl(var(--chart-1))"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
