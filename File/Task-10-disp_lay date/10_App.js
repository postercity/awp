// App.js
import React, { useState, useEffect } from "react";
import DateDisplay from "./DateDisplay";

function App() {
  // parent keeps the "date" in its state
  const [now, setNow] = useState(new Date());

  // update the date every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>Parent (functional) → pass state to Class Component</h1>
      {/* pass the parent's state as a prop named `currentDate` */}
      <DateDisplay currentDate={now} />
    </div>
  );
}

export default App;
