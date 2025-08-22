import { Component } from "react";

interface State {
  productCode: string;
  productName: string;
  price: number;
  quantity: number;
}
export default class Ex5 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      productCode: "",
      productName: "",
      price: 0,
      quantity: 1,
    };
  }
  handleChange = (event) => {
    const { n, m } = event.target;
    this.setState({
      ...this.state,
      [n]: n === "price" || n === "quantity" ? Number(m) : m,
    });
  };
  handleSubmit = (event) => {
    event.preventDefault();
    console.log("Product:", this.state);
  };

  render() {
    return (
      <div
        style={{
          width: "300px",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "5px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Thêm mới sản phẩm</h2>
        <form onSubmit={this.handleSubmit} style={{ textAlign: "center" }}>
          <div>
            <label>Mã sản phẩm</label>
            <div>
              <input
                type="text"
                name="productCode"
                value={this.state.productCode}
                onChange={this.handleChange}
                style={{ margin: "5px", width: "285px", height:"30px" }}
              />
            </div>
          </div>
          <div>
            <label>Tên sản phẩm</label>
            <div>
              <input
                type="text"
                name="productName"
                value={this.state.productName}
                onChange={this.handleChange}
                style={{ margin: "5px", width: "285px", height:"30px" }}
              />
            </div>
          </div>
          <div>
            <label>Giá</label>
            <div>
              <input
                type="number"
                name="price"
                value={this.state.price}
                onChange={this.handleChange}
                style={{ margin: "5px", width: "285px", height:"30px"}}
              />
            </div>
          </div>
          <div>
            <label>Số lượng</label>
            <div>
              <input
                type="number"
                name="quantity"
                value={this.state.quantity}
                min={1}
                step={1}
                onChange={this.handleChange}
                style={{ margin: "5px", width: "285px", height:"30px" }}
              />
            </div>
          </div>
          <button type="submit"  style={{marginTop:"20px", width: "300px", height:"30px", backgroundColor:"cyan",borderColor:"cyan"}}>Đăng ký</button>
        </form>
      </div>
    );
  }
}
