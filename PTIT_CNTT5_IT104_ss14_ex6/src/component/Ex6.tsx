import { Component } from "react";

interface State {
  gender: string;
  result: string;
}

export default class Ex6 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "",
      result: "",
    };
  }

  handleChange = (event) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.gender) {
      this.setState({ result: this.state.gender });
    } else {
      this.setState({ result: "" });
    }
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>Giới tính: {this.state.result || ""}</label>
        <br />
        <input
          type="radio"
          name="gender"
          value="Nam"
          checked={this.state.gender === "Nam"}
          onChange={this.handleChange}
        />{" "}
        Nam
        <br />
        <input
          type="radio"
          name="gender"
          value="Nữ"
          checked={this.state.gender === "Nữ"}
          onChange={this.handleChange}
        />{" "}
        Nữ
        <br />
        <input
          type="radio"
          name="gender"
          value="Khác"
          checked={this.state.gender === "Khác"}
          onChange={this.handleChange}
        />{" "}
        Khác
        <br />
        <button type="submit">Submit</button>
      </form>
    );
  }
}
