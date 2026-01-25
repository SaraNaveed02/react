import React from 'react'

const Size = () => {
  const basePrice = 2000; // Original price for 50ml
  const sizes = [
    { size: "30ml" },
    { size: "50ml" },
    { size: "100ml" },
    { size: "Attar 12ml" }
  ];

  return (
    <div>
      {sizes.map((item, index) => {
        let price;
        if (item.size === "30ml") {
          price = Math.round(basePrice * 1.2); // increase 20%
        } else if (item.size === "100ml") {
          price = Math.round(basePrice * 1.8); // increase 80%
        } else if (item.size === "50ml") {
          price = basePrice; // original price
        } else if (item.size === "Attar 12ml") {
          price = Math.round(basePrice * 0.8); // decrease 20%
        }
        return (
          <div key={index}>
            {item.size}: Rs.{price}
          </div>
        );
      })}
    </div>
  )
}

export default Size
