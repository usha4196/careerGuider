'use client';
import { Bar, BarChart, XAxis, YAxis, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';

const chartData = [
  { skill: 'Python', current: 40, required: 80 },
  { skill: 'React', current: 60, required: 90 },
  { skill: 'SQL', current: 30, required: 70 },
  { skill: 'Cloud', current: 20, required: 75 },
  { skill: 'AI/ML', current: 10, required: 85 },
];

const chartConfig = {
  current: { label: 'Current', color: 'hsl(var(--chart-1))' },
  required: { label: 'Required', color: 'hsl(var(--muted))' },
};

export function SkillGaps() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Skill Gaps</CardTitle>
        <CardDescription>
          Your current skills vs. required skills for your target career.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="w-full h-[300px]">
          <BarChart data={chartData} layout="vertical" margin={{ left: 10 }}>
            <XAxis type="number" hide />
            <YAxis
              dataKey="skill"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              width={80}
              className="text-sm"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="required"
              stackId="a"
              fill="var(--color-required)"
              radius={[0, 4, 4, 0]}
            />
            <Bar
              dataKey="current"
              stackId="a"
              fill="var(--color-current)"
              radius={[4, 4, 4, 4]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
