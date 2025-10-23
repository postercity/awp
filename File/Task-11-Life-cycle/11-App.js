import React, { Component } from "react";
import LifeCycleDemo from "./LifeCycleDemo";

class App extends Component {
  state = { show: true };

  toggleComponent = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    return (
      <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
        <h1>React Component Lifecycle Demo</h1>
        <button onClick={this.toggleComponent}>
          {this.state.show ? "Unmount Component" : "Mount Component"}
        </button>
        <hr />
        {this.state.show && <LifeCycleDemo />}
      </div>
    );
  }
}

export default App;
