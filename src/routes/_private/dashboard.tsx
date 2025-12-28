import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { Plug, Code2, User, ClipboardList } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useTimeSeries } from "@/hooks/useDashboard";
import type { StockResponse } from "@/api/endpoints/dashboardApi";

export const Route = createFileRoute("/_private/dashboard")({
  component: DashboardPage,
});

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const processChartData = (apiResponse: StockResponse | undefined) => {
  const monthlyData = new Map<number, { close: number; count: number }>();

  if (apiResponse?.["Time Series (Daily)"]) {
    Object.entries(apiResponse["Time Series (Daily)"]).forEach(([date, values]) => {
      const monthIndex = new Date(date).getMonth();
      const existing = monthlyData.get(monthIndex) || { close: 0, count: 0 };
      monthlyData.set(monthIndex, {
        close: existing.close + parseFloat(values["4. close"]),
        count: existing.count + 1,
      });
    });
  }

  return MONTHS.map((month, i) => {
    const data = monthlyData.get(i);
    return { date: month, close: data ? Math.round((data.close / data.count) * 100) / 100 : 0 };
  });
};

const chartConfig = {
  close: { label: "Price", color: "hsla(216, 32%, 49%, 1)" },
} satisfies ChartConfig;

function DashboardPage() {
  const { data: stockData, isLoading } = useTimeSeries();
  const chartData = useMemo(() => processChartData(stockData), [stockData]);

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="shadow-sm border-gray-100">
          <CardContent className="px-6 py-1">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-2.5 rounded-lg">
                <ClipboardList className="h-5 w-5 text-[#567099]" />
              </div>
              <span className="text-2xl font-bold text-gray-900">208</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Total Request</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                total of requests in the last 30 days
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-100">
          <CardContent className="px-6 py-1">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-2.5 rounded-lg">
                <Plug className="h-5 w-5 text-[#567099]" />
              </div>
              <span className="text-2xl font-bold text-gray-900">89</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Total Gateway</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Total of existing gateways
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-100">
          <CardContent className="px-6 py-1">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-2.5 rounded-lg">
                <Code2 className="h-5 w-5 text-[#567099]" />
              </div>
              <span className="text-2xl font-bold text-gray-900">622</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Total Source</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                total of existing sources
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-100">
          <CardContent className="px-6 py-1">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-2.5 rounded-lg">
                <User className="h-5 w-5 text-[#567099]" />
              </div>
              <span className="text-2xl font-bold text-gray-900">120</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Total User</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                total of registered users
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Chart */}
      <Card className="shadow-sm border-gray-100">
        <CardHeader className="flex flex-row items-center justify-between pb-6 border-b border-gray-50">
          <div>
            <p className="text-xs text-gray-400 mb-1">Timeline</p>
            <CardTitle className="text-base font-bold text-gray-900">Data Timeline</CardTitle>
          </div>
          <div className="flex bg-gray-50 p-1 rounded-lg">
            <button className="px-4 py-1.5 text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors">Month</button>
            <button className="px-4 py-1.5 text-xs font-bold text-white bg-[#567099] rounded-md shadow-sm">Year</button>
            <button className="px-4 py-1.5 text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors">Adv</button>
          </div>
        </CardHeader>
        <CardContent className="px-2 pt-8 sm:px-6 pb-6">
          {isLoading ? (
            <div className="h-[350px] flex items-center justify-center text-gray-400">Loading chart...</div>
          ) : (
            <ChartContainer config={chartConfig} className="aspect-auto h-[350px] w-full">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillClose" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-close)" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="var(--color-close)" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#F3F4F6" />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={16}
                  minTickGap={32}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                />
                <YAxis
                  orientation="right"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  tickMargin={16}
                />
                <ChartTooltip
                  cursor={{ stroke: "#567099", strokeWidth: 1, strokeDasharray: "4 4" }}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Area
                  dataKey="close"
                  type="monotone"
                  fill="url(#fillClose)"
                  fillOpacity={0.4}
                  stroke="var(--color-close)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
