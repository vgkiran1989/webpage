import React, { useEffect, useState } from "react";
import "./Project.css";

function Project() {
  const [data, setData] = useState([]);

  async function fetchData() {
    const result = await fetch("https://fakestoreapi.com/products");
    const myresult = await result.json();
    setData(myresult);
  }

  useEffect(() => {
    fetchData();
  }, []); // ✅ empty dependency array to prevent infinite loop

  return (
    <div id="main">
      <h1 className="heading">🛍️ OUR PREMIUM COLLECTION</h1>
      <div className="product-container">
        {data.map((item) => (
          <div className="product-card" key={item.id}>
            <img className="product-image" src={item.image} alt={item.title} />
            <div className="product-info">
              <h2 className="product-title">{item.title}</h2>
              <p className="product-price">${item.price.toFixed(2)}</p>
              <div className="product-rating">
                ⭐ {item.rating.rate} ({item.rating.count} reviews)
              </div>
              <button className="buy-btn">Add to Cart</button>
            
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;