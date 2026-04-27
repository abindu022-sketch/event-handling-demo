import React from "react";

function BasicEvents() {
  const handleClick = () => {
    alert("Button was clicked!");
  };
  const handleMouseEnter = () => {
    console.log("Mouse is over the button!");
  };

  const handleMouseLeave = () => {
    console.log("Mouse left the button!");
  };

  const handleInputChange = (event) => {
    console.log("Input value changed:", event.target.value);
  }
    return (
        <div>
            <h2>Multiple Events Types</h2>
            <button onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            >Hover and Click Me</button>
            <br/>

            <input 
            type="text" 
            placeholder="Type something..." 
            onChange={handleInputChange} />
        </div>
    );
}

export default BasicEvents;