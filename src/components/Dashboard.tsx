import React from "react";
import Header from "@/components/Header";
import MoistureCard from "@/components/MoistureCard";
import TankCard from "@/components/TankCard";
import StatusCard from "@/components/StatusCard";
import { useFirebaseData } from "@/hooks/useFirebaseData";

const SETPOINT = 75;

const Dashboard = () => {
  const { moisture, tankLevel, loadCellOn, waterMotorOn, moistureHistory, tankHistory } =
    useFirebaseData();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="p-4 md:p-6 max-w-7xl mx-auto">
        {/* Live indicator */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-muted-foreground font-medium">
            LIVE — Firebase Realtime Database
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <MoistureCard
            currentValue={moisture}
            setpoint={SETPOINT}
            history={moistureHistory}
          />
          <TankCard currentLevel={tankLevel} history={tankHistory} />
          <StatusCard title="Load Cell Status" isOn={loadCellOn} />
          <StatusCard title="Water Motor Status" isOn={waterMotorOn} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;