// TotalPriceComponent.js
import React from "react";

function TotalPriceComponent(props) {
  const { items } = props;

  const totalPrice = items.reduce(
    (total, item) => total + item.prix * item.quantite,
    0
  );

  return (
    <div>
      <h2>Total Price Component</h2>
      <p>Total Price: {totalPrice}</p>
    </div>
  );
}

export default TotalPriceComponent;
