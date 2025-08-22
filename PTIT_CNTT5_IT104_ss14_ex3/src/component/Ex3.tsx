import { Component } from "react";

interface State {
  title: string;
}
export default class Ex3 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      title: "Rikkei Academy",
    };
  }
  handleChange = () =>{
    this.setState({title:"RikkeiSoft"})
  }
  render() {
    return(
        <>
        <h1>{this.state.title}</h1>
        <button onClick={this.handleChange}>change status</button>
        </>
    ) 
  }
}
