import React from "react";

interface StatusCardProps {
  title: string;
  isOn: boolean;
}

const StatusCard = ({ title, isOn }: StatusCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-5">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-5">
        {title}
      </h2>

      <div className="flex items-center gap-4">
        {/* Industrial indicator light */}
        <div
          className={`w-12 h-12 rounded-full border-4 ${
            isOn
              ? "bg-success border-success/50 shadow-[0_0_12px_hsl(150,50%,38%,0.3)]"
              : "bg-destructive border-destructive/50 shadow-[0_0_12px_hsl(0,55%,48%,0.2)]"
          }`}
        />

        <div>
          <span
            className={`text-lg font-bold ${
              isOn ? "text-success" : "text-destructive"
            }`}
          >
            {isOn ? "ON" : "OFF"}
          </span>
          <p className="text-xs text-muted-foreground">
            {isOn ? "Running" : "Stopped"}
          </p>
        </div>
      </div>

      {/* Status bar */}
      <div className="mt-5 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              isOn ? "bg-success animate-pulse" : "bg-destructive"
            }`}
          />
          <span className="text-xs text-muted-foreground">
            Status: {isOn ? "Active" : "Inactive"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatusCard;
