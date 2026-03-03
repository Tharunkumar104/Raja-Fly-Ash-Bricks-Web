import React, { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import MoistureCard from "@/components/MoistureCard";
import TankCard from "@/components/TankCard";
import StatusCard from "@/components/StatusCard";

const SETPOINT = 75;
const MAX_READINGS = 10;

const getTimeLabel = () => {
  const now = new Date();
  return now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const randomBetween = (min: number, max: number) =>
  Math.round((Math.random() * (max - min) + min) * 10) / 10;

const Dashboard = () => {
  const [moisture, setMoisture] = useState(72);
  const [tankLevel, setTankLevel] = useState(65);
  const [loadCellOn, setLoadCellOn] = useState(true);
  const [waterMotorOn, setWaterMotorOn] = useState(false);

  const [moistureHistory, setMoistureHistory] = useState<
    { time: string; moisture: number }[]
  >([]);
  const [tankHistory, setTankHistory] = useState<
    { time: string; level: number }[]
  >([]);

  const updateData = useCallback(() => {
    const time = getTimeLabel();
    const newMoisture = randomBetween(60, 90);
    const newTank = randomBetween(20, 100);

    setMoisture(newMoisture);
    setTankLevel(newTank);
    setLoadCellOn(Math.random() > 0.3);
    setWaterMotorOn(Math.random() > 0.5);

    setMoistureHistory((prev) => {
      const next = [...prev, { time, moisture: newMoisture }];
      return next.slice(-MAX_READINGS);
    });

    setTankHistory((prev) => {
      const next = [...prev, { time, level: newTank }];
      return next.slice(-MAX_READINGS);
    });
  }, []);

  useEffect(() => {
    updateData();
    const interval = setInterval(updateData, 3000);
    return () => clearInterval(interval);
  }, [updateData]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="p-4 md:p-6 max-w-7xl mx-auto">
        {/* Live indicator */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-muted-foreground font-medium">
            LIVE — Updating every 3 seconds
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
