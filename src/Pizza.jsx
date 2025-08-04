import React from "react";

// using props
const Pizza = (props) => {
    console.log(props)
  return (
    <div>
      <img src={props.pizzaObj.photoName} alt={props.pizzaObj.name} />
      <h3>{props.pizzaObj.name}</h3>
      <p>{props.pizzaObj.ingredients}</p>
    </div>
  );
};


export default Pizza;
