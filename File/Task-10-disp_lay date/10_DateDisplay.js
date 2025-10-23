// DateDisplay.js
import React, { Component } from "react";

class DateDisplay extends Component {
  render() {
    // read the date passed from parent via props
    const { currentDate } = this.props;

    // defensive: if no date passed, show placeholder
    if (!currentDate) return <p>No date provided</p>;

    return (
      <div>
        <h2>Current date & time (from parent state):</h2>
        <p>{currentDate.toLocaleString()}</p>
      </div>
    );
  }
}

export default DateDisplay;
