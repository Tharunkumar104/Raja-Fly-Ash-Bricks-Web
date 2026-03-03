import { useEffect, useState } from "react";
import { db } from "./firebase";
import { ref, onValue } from "firebase/database";

function App() {
  const [moisture, setMoisture] = useState(null);

  useEffect(() => {
    const moistureRef = ref(db, "sensors/moisture");

    onValue(moistureRef, (snapshot) => {
      setMoisture(snapshot.val());
    });
  }, []);

  if (moisture === null) {
    return <h1>Waiting for Moisture Data...</h1>;
  }

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#0f172a",
      color: "white",
      flexDirection: "column"
    }}>
      <h1>Moisture Sensor Dashboard</h1>
      <h2 style={{ fontSize: "60px", marginTop: "20px" }}>
        {moisture}%
      </h2>
    </div>
  );
}

export default App;