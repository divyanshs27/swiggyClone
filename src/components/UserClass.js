import React from "react";
class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log("UserClass - constructor", props);
    this.state = {
      count: 0,
      count2: 1,
    };
  }
  render() {
    const { name, location, age } = this.props;
    const { count, count2 } = this.state;
    return (
      <div className="user-card">
        <h2>
          Count: {count}, count2: {count2}{" "}
        </h2>
        <button
          onClick={() => {
            this.setState({
              count: count + 1,
            });
          }}
        >
          Count Increase
        </button>
        <h2>Name: {name}</h2>
        <h3>Location: {location}</h3>
        <h3>Age {age} years old</h3>
      </div>
    );
  }
}
export default UserClass;
