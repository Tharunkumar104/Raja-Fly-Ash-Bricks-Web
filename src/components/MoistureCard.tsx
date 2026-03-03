import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  ReferenceLine,
} from "recharts";

interface DataPoint {
  time: string;
  moisture: number;
}

interface MoistureCardProps {
  currentValue: number;
  setpoint: number;
  history: DataPoint[];
}

const MoistureCard = ({ currentValue, setpoint, history }: MoistureCardProps) => {
  const isWarning = currentValue > setpoint;

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-5">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
        Moisture Monitoring
      </h2>

      <div className="flex items-end gap-4 mb-1">
        <span
          className={`text-4xl font-bold ${
            isWarning ? "text-warning" : "text-foreground"
          }`}
        >
          {currentValue.toFixed(1)}%
        </span>
        {isWarning && (
          <span className="text-xs font-medium text-warning mb-1.5">
            ▲ ABOVE SETPOINT
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground mb-5">
        Setpoint: {setpoint}%
      </p>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210,10%,88%)" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10, fill: "hsl(210,6%,45%)" }}
              axisLine={{ stroke: "hsl(210,10%,88%)" }}
            />
            <YAxis
              domain={[50, 100]}
              tick={{ fontSize: 10, fill: "hsl(210,6%,45%)" }}
              axisLine={{ stroke: "hsl(210,10%,88%)" }}
            />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                background: "hsl(0,0%,100%)",
                border: "1px solid hsl(210,10%,88%)",
                borderRadius: 4,
              }}
            />
            <ReferenceLine
              y={setpoint}
              stroke="hsl(150,18%,38%)"
              strokeDasharray="4 4"
              label={{ value: "SP", fontSize: 10, fill: "hsl(150,18%,38%)" }}
            />
            <Line
              type="monotone"
              dataKey="moisture"
              stroke="hsl(210,11%,20%)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MoistureCard;
