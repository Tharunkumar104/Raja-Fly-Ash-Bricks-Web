import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface DataPoint {
  time: string;
  level: number;
}

interface TankCardProps {
  currentLevel: number;
  history: DataPoint[];
}

const TankCard = ({ currentLevel, history }: TankCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-5">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
        Water Tank Level
      </h2>

      <div className="flex items-center gap-6 mb-5">
        {/* Tank visual */}
        <div className="relative w-16 h-28 border-2 border-muted-foreground/30 rounded-b-lg bg-muted/50 overflow-hidden">
          <div
            className="absolute bottom-0 left-0 right-0 bg-primary/70 transition-all duration-1000 ease-out rounded-b-md"
            style={{ height: `${currentLevel}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-foreground drop-shadow-sm">
              {currentLevel.toFixed(0)}%
            </span>
          </div>
          {/* Tank top lip */}
          <div className="absolute -top-1 -left-0.5 -right-0.5 h-1.5 bg-muted-foreground/30 rounded-t" />
        </div>

        <div>
          <span className="text-4xl font-bold text-foreground">
            {currentLevel.toFixed(1)}%
          </span>
          <p className="text-xs text-muted-foreground mt-1">Current Level</p>
        </div>
      </div>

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
              domain={[0, 100]}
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
            <Line
              type="monotone"
              dataKey="level"
              stroke="hsl(150,18%,38%)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TankCard;
