import React, { useState, useEffect } from "react";

function DateTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const style = {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  };

  return (
    <div style={style}>
      <h2>Current Date and Time</h2>
      <h3>{time.toLocaleDateString()}</h3>
      <h3>{time.toLocaleTimeString()}</h3>
    </div>
  );
}

export default DateTime;
