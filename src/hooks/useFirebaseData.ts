import { useState, useEffect } from "react";
import { database } from "@/lib/firebase";
import { ref, onValue } from "firebase/database";

const MAX_READINGS = 10;

const getTimeLabel = () => {
  const now = new Date();
  return now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

interface SensorData {
  moisture: number;
  tankLevel: number;
  loadCellOn: boolean;
  waterMotorOn: boolean;
  moistureHistory: { time: string; moisture: number }[];
  tankHistory: { time: string; level: number }[];
}

export const useFirebaseData = (): SensorData => {
  const [moisture, setMoisture] = useState(0);
  const [tankLevel, setTankLevel] = useState(0);
  const [loadCellOn, setLoadCellOn] = useState(false);
  const [waterMotorOn, setWaterMotorOn] = useState(false);
  const [moistureHistory, setMoistureHistory] = useState<
    { time: string; moisture: number }[]
  >([]);
  const [tankHistory, setTankHistory] = useState<
    { time: string; level: number }[]
  >([]);

  useEffect(() => {
    // Listen to the root sensor data node
    // Adjust these paths to match your actual Firebase DB structure
    const sensorRef = ref(database, "/");

    const unsubscribe = onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;

      const time = getTimeLabel();

      // Adapt these field names to your actual Firebase structure
      // Common structures: data.moisture, data.Moisture, data.sensorData.moisture, etc.
      const newMoisture = Number(data.moisture ?? data.Moisture ?? moisture);
      const newTank = Number(data.tankLevel ?? data.TankLevel ?? data.waterTank ?? tankLevel);
      const newLoadCell = Boolean(data.loadCell ?? data.LoadCell ?? data.loadCellStatus ?? loadCellOn);
      const newMotor = Boolean(data.waterMotor ?? data.WaterMotor ?? data.waterMotorStatus ?? waterMotorOn);

      setMoisture(newMoisture);
      setTankLevel(newTank);
      setLoadCellOn(newLoadCell);
      setWaterMotorOn(newMotor);

      setMoistureHistory((prev) => {
        const next = [...prev, { time, moisture: newMoisture }];
        return next.slice(-MAX_READINGS);
      });

      setTankHistory((prev) => {
        const next = [...prev, { time, level: newTank }];
        return next.slice(-MAX_READINGS);
      });
    });

    return () => unsubscribe();
  }, []);

  return { moisture, tankLevel, loadCellOn, waterMotorOn, moistureHistory, tankHistory };
};