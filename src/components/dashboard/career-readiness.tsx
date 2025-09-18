'use client';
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
import { Pie, PieChart, Cell } from 'recharts';

const chartData = [
  { name: 'Readiness', value: 75, fill: 'hsl(var(--primary))' },
  { name: 'Gap', value: 25, fill: 'hsl(var(--muted))' },
];
const chartConfig = {};

export function CareerReadiness() {
  const readinessScore = chartData[0].value;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Career Readiness Score</CardTitle>
        <CardDescription>An evaluation of your profile strength.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center items-center h-[250px] relative">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel hideIndicator />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={80}
              outerRadius={100}
              startAngle={90}
              endAngle={450}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  className="stroke-background focus:outline-none"
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-primary">
            {readinessScore}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
