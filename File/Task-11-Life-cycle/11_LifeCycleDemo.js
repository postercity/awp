import React, { Component } from "react";

class LifeCycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = { counter: 0 };
    console.log("Constructor: Component is created");
  }

  componentDidMount() {
    console.log("componentDidMount: Component added to DOM");
    this.timer = setInterval(() => {
      this.setState({ counter: this.state.counter + 1 });
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    console.log(
      "componentDidUpdate: Component updated. Previous counter:",
      prevState.counter
    );
  }

  componentWillUnmount() {
    console.log("componentWillUnmount: Component will be removed");
    clearInterval(this.timer);
  }

  render() {
    console.log("Render: UI rendering");
    return (
      <div>
        <h2>Lifecycle Demo Component</h2>
        <p>Counter: {this.state.counter}</p>
      </div>
    );
  }
}

export default LifeCycleDemo;
