"use client";

import {
  FunnelChart as RechartsFunnelChart,
  Funnel,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FunnelData {
  registeredUsers: number;
  firstVideoUsers: number;
  successfulFirstVideoUsers: number;
}

interface FunnelChartProps {
  data: FunnelData;
}

const FUNNEL_DATA = [
  { name: "注册用户", value: 0, color: "#8b5cf6" },
  { name: "发起任务", value: 0, color: "#a78bfa" },
  { name: "至少一次结算", value: 0, color: "#c4b5fd" },
];

export function FunnelChart({ data }: FunnelChartProps) {
  const chartData = FUNNEL_DATA.map((item) => {
    switch (item.name) {
      case "注册用户":
        return { ...item, fill: item.color, value: data.registeredUsers };
      case "发起任务":
        return { ...item, fill: item.color, value: data.firstVideoUsers };
      case "至少一次结算":
        return { ...item, fill: item.color, value: data.successfulFirstVideoUsers };
      default:
        return { ...item, fill: item.color };
    }
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>用户激活漏斗</CardTitle>
        <CardDescription>
          按北京时间注册日分组，排除管理员。观察注册至今的任务结算，未验证下载。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RechartsFunnelChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <Funnel
              dataKey="value"
              nameKey="name"
              stroke="none"
              fill="#8b5cf6"
              isAnimationActive
            >
              <LabelList
                dataKey="value"
                position="center"
                content={({ x, y, width, value }) => {
                  const centerX = Number(x ?? 0) + Number(width ?? 0) / 2;
                  const centerY = Number(y ?? 0);
                  return (
                    <text
                      x={centerX}
                      y={centerY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize={14}
                      fontWeight={600}
                    >
                      {value}
                    </text>
                  );
                }}
              />
            </Funnel>
            <Tooltip
              formatter={(value, name) => [
                typeof value === "number" ? value.toLocaleString() : String(value ?? ""),
                String(name ?? ""),
              ]}
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
            />
          </RechartsFunnelChart>
        </ResponsiveContainer>

        {/* Conversion rates */}
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">注册 → 发起任务</span>
            <span className="font-medium">
              {data.registeredUsers > 0
                ? ((data.firstVideoUsers / data.registeredUsers) * 100).toFixed(1)
                : 0}%
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">发起任务 → 有结算</span>
            <span className="font-medium">
              {data.firstVideoUsers > 0
                ? ((data.successfulFirstVideoUsers / data.firstVideoUsers) * 100).toFixed(1)
                : 0}%
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">整体转化率</span>
            <span className="font-medium">
              {data.registeredUsers > 0
                ? ((data.successfulFirstVideoUsers / data.registeredUsers) * 100).toFixed(1)
                : 0}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
