import { Component } from 'react'

interface State {
  title: string;
}
export default class Ex4 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      title: "Học code để đi làm"
    };
  }
  handleChange = () => {
    this.setState({
      title: "Học code sẽ thành công. Cố lên!!!"
    });
  }
  shouldComponentUpdate(nextProps: object, nextState: State) {
    console.log(nextState.title);
    return false;
  }
  render() {
    return (
      <>
        <h2>{this.state.title}</h2>
        <button onClick={this.handleChange}>Change</button>
      </>
    )
  }
}
