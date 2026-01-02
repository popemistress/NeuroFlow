'use client';
import { useState, useEffect } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from './ui/skeleton';

const chartConfig = {
  recall: {
    label: 'Recall Strength',
    color: 'hsl(var(--primary))',
  },
} as const;

export function ProgressChart() {
  const [chartData, setChartData] = useState<any[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Generate data on client-side to avoid hydration mismatch
    const data = [
      { day: 'Mon', recall: Math.floor(Math.random() * 50) + 40 },
      { day: 'Tue', recall: Math.floor(Math.random() * 50) + 45 },
      { day: 'Wed', recall: Math.floor(Math.random() * 50) + 50 },
      { day: 'Thu', recall: Math.floor(Math.random() * 50) + 48 },
      { day: 'Fri', recall: Math.floor(Math.random() * 50) + 55 },
      { day: 'Sat', recall: Math.floor(Math.random() * 50) + 65 },
      { day: 'Sun', recall: Math.floor(Math.random() * 50) + 75 },
    ];
    setChartData(data);
  }, []);

  if (!isClient) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[250px] w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Progress Overview</CardTitle>
        <CardDescription>
          Your recall strength over the last 7 days.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <ResponsiveContainer>
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <YAxis
                domain={[0, 100]}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
                tickFormatter={(value) => `${value}%`}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="recall" fill="var(--color-recall)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
