'use client';
import { PolarGrid, PolarAngleAxis, Radar, RadarChart } from 'recharts';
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
  { subject: 'Creative', strength: 8, interest: 9 },
  { subject: 'Technical', strength: 9, interest: 8 },
  { subject: 'Analytical', strength: 7, interest: 7 },
  { subject: 'Social', strength: 6, interest: 8 },
  { subject: 'Leadership', strength: 8, interest: 6 },
  { subject: 'Organization', strength: 7, interest: 5 },
];

const chartConfig = {
  strength: { label: 'Strength', color: 'hsl(var(--chart-1))' },
  interest: { label: 'Interest', color: 'hsl(var(--chart-2))' },
};

export function StrengthsInterests() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Strengths vs. Interests</CardTitle>
        <CardDescription>
          Mapping your personal strengths against your interests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="w-full h-[300px]">
          <RadarChart data={chartData}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <PolarAngleAxis dataKey="subject" className="text-xs"/>
            <PolarGrid />
            <Radar
              dataKey="strength"
              stroke="var(--color-strength)"
              fill="var(--color-strength)"
              fillOpacity={0.6}
            />
            <Radar
              dataKey="interest"
              stroke="var(--color-interest)"
              fill="var(--color-interest)"
              fillOpacity={0.6}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
