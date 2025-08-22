import { Component } from "react";

interface name {
  userName: string;
}

export default class Ex01 extends Component<object, name> {
  constructor(props: object) {
    super(props);
    this.state = {
      userName: "",
    };
  }
  componentDidMount() {
    this.setState({
      userName: "THD",
    });
  }
  render() {
    return (
      <>
        <p>{this.state.userName}</p>
      </>
    );
  }
}
