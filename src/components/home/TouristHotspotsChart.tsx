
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
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { useTranslations } from 'next-intl';
import { PieChart, Pie, Cell } from 'recharts';

const chartData = [
  { place: 'Taj Mahal', visitors: 4500, fill: 'var(--color-taj-mahal)' },
  { place: 'Hampi', visitors: 2800, fill: 'var(--color-hampi)' },
  { place: 'Goa Beaches', visitors: 3200, fill: 'var(--color-goa)' },
  { place: 'Jaipur', visitors: 2500, fill: 'var(--color-jaipur)' },
  { place: 'Kerala Backwaters', visitors: 2000, fill: 'var(--color-kerala)' },
];

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
  'taj-mahal': {
    label: 'Taj Mahal',
    color: 'hsl(var(--chart-1))',
  },
  hampi: {
    label: 'Hampi',
    color: 'hsl(var(--chart-2))',
  },
  goa: {
    label: 'Goa Beaches',
    color: 'hsl(var(--chart-3))',
  },
  jaipur: {
    label: 'Jaipur',
    color: 'hsl(var(--chart-4))',
  },
  kerala: {
    label: 'Kerala Backwaters',
    color: 'hsl(var(--chart-5))',
  },
};

export function TouristHotspotsChart() {
  const t = useTranslations('HomePage');
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">{t('topHotspots')}</CardTitle>
        <CardDescription>{t('hotspotsDescription')}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="visitors"
              nameKey="place"
              innerRadius={60}
              strokeWidth={5}
            >
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="place" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
