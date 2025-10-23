// src/App.js
import React from "react";
import RegistrationForm from "./Registration";  // import the component

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>Registration Page using Controlled Components</h1>
      <RegistrationForm />
    </div>
  );
}

export default App;
