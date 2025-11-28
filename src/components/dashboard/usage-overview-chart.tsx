"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { usageData } from "@/lib/data"
import { ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const chartConfig = {
    usage: {
        label: "Usage (m³)",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig

export function UsageOverviewChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={usageData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <XAxis
                    dataKey="month"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value} m³`}
                />
                <Tooltip
                    cursor={{fill: 'hsl(var(--accent))', radius: 4}}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="usage" fill="var(--color-usage)" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    </ChartContainer>
  )
}
