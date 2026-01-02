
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
    { skill: "Association", value: 90 },
    { skill: "Link Method", value: 85 },
    { skill: "Memory Palace Method", value: 75 },
    { skill: "Alpha Codes", value: 95 },
    { skill: "Attention Stability", value: 80 },
];

const chartConfig = {
  value: {
    label: 'Skill Level',
    color: 'hsl(var(--chart-1))',
  },
  skill: {
    label: 'Skill',
  },
} 

export function SkillsChart() {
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
          <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="hsl(var(--border) / 0.2)" tick={false} axisLine={false} />
          <Radar
            name="Skill Level"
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
