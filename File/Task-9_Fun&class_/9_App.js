import React from "react";
import Greeting from "./Greeting";
import GreetingClass from "./GreetingClass";

function App() {
  return (
    <div>
      <Greeting name="Alice" />
      <GreetingClass name="Bob" />
    </div>
  );
}

export default App;
