
'use client';

import * as React from 'react';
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
import { useTranslations } from 'next-intl';
import { PieChart, Pie, Cell, Sector } from 'recharts';

const chartData = [
  { place: 'Taj Mahal, Agra', visitors: 6500, fill: 'var(--color-taj-mahal)' },
  { place: 'Amer Fort, Jaipur', visitors: 4200, fill: 'var(--color-jaipur)' },
  { place: 'Golden Temple, Amritsar', visitors: 5800, fill: 'var(--color-hampi)' },
  { place: 'Beaches of Goa', visitors: 4800, fill: 'var(--color-goa)' },
  { place: 'Kerala Backwaters', visitors: 3500, fill: 'var(--color-kerala)' },
];

const chartConfig = {
  visitors: {
    label: 'Visitors',
  },
  'taj-mahal': {
    label: 'Taj Mahal, Agra',
    color: 'hsl(var(--chart-1))',
  },
  'hampi': {
    label: 'Golden Temple, Amritsar',
    color: 'hsl(var(--chart-2))',
  },
  'goa': {
    label: 'Beaches of Goa',
    color: 'hsl(var(--chart-3))',
  },
  'jaipur': {
    label: 'Amer Fort, Jaipur',
    color: 'hsl(var(--chart-4))',
  },
  'kerala': {
    label: 'Kerala Backwaters',
    color: 'hsl(var(--chart-5))',
  },
};

const ActiveShape = (props: any) => {
  const RADIAN = Math.PI / 180;
  const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius + 10) * cos;
  const sy = cy + (outerRadius + 10) * sin;
  const mx = cx + (outerRadius + 30) * cos;
  const my = cy + (outerRadius + 30) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 22;
  const ey = my;
  const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill} className="font-semibold text-sm">
        {payload.place.split(',')[0]}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 6}
        outerRadius={outerRadius + 10}
        fill={fill}
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="hsl(var(--foreground))" className="text-xs">{`Visitors ${value.toLocaleString()}`}</text>
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="hsl(var(--muted-foreground))" className="text-xs">
        {`(Share ${(percent * 100).toFixed(2)}%)`}
      </text>
    </g>
  );
};


export function TouristHotspotsChart() {
  const t = useTranslations('HomePage');
  const [activeIndex, setActiveIndex] = React.useState(0);

  const onPieEnter = React.useCallback(
    (_: any, index: number) => {
      setActiveIndex(index);
    },
    [setActiveIndex]
  );

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">{t('topHotspots')}</CardTitle>
        <CardDescription>{t('hotspotsDescription')} (Last 30 Days - Simulated)</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[350px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              activeIndex={activeIndex}
              activeShape={ActiveShape}
              data={chartData}
              dataKey="visitors"
              nameKey="place"
              innerRadius={70}
              outerRadius={90}
              strokeWidth={2}
              onMouseEnter={onPieEnter}
            >
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} className="stroke-background hover:opacity-80" />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
