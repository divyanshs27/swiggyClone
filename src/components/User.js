import React from "react";
const User = ({name, location, age}) => {
    const [count, setCount] = React.useState(0);
    const [count2, setCount2] = React.useState(1); 
    return (
        <div className="user-card">
            <h2>Count: {count}</h2>
            <h2>Name: {name}</h2>
            <h3>Location: {location}</h3>
            <h3>Age {age} years old</h3>
        </div>
    )
};
export default User;