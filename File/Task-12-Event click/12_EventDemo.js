// src/EventDemo.js
import React, { Component } from "react";

class EventDemo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      message: ""
    };

    // Bind the normal function
    this.handleShowDate = this.handleShowDate.bind(this);
  }

  // Normal function (needs binding)
  handleShowDate() {
    const now = new Date().toLocaleString();
    this.setState({ message: `Current date & time: ${now}` });
  }

  // Arrow function (auto-bound)
  handleShowGoodbye = () => {
    this.setState({ message: "Good Bye" });
  };

  render() {
    return (
      <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
        <h2>Event Handling Example</h2>

        <button onClick={this.handleShowDate}>
          Show Date & Time (normal function)
        </button>{" "}

        <button onClick={this.handleShowGoodbye}>
          Show Goodbye (arrow function)
        </button>

        <div style={{ marginTop: 20, fontSize: "1.1rem" }}>
          {this.state.message}
        </div>
      </div>
    );
  }
}

export default EventDemo;
