import React, { useState } from "react";
import { pizzaCart as initialCart } from "../pizzas";

const Cart = () => {
  const [cart, setCart] = useState(initialCart);

  const increaseCount = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  };

  const decreaseCount = (id) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            return { ...item, count: item.count - 1 };
          }
          return item;
        })
        .filter((item) => item.count > 0),
    );
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);

  return (
    <div className="container mt-5">
      <h3>Detalles del pedido:</h3>
      <div className="p-3 bg-light rounded">
        {cart.map((item) => (
          <div
            key={item.id}
            className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2"
          >
            <div className="d-flex align-items-center">
              <img
                src={item.img}
                alt={item.name}
                style={{ width: "70px", borderRadius: "5px" }}
              />
              <h5 className="ms-3 text-capitalize">{item.name}</h5>
            </div>
            <div className="d-flex align-items-center">
              <span className="me-3 fw-bold">
                ${(item.price * item.count).toLocaleString("es-CL")}
              </span>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => decreaseCount(item.id)}
              >
                -
              </button>
              <span className="mx-3 fw-bold">{item.count}</span>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => increaseCount(item.id)}
              >
                +
              </button>
            </div>
          </div>
        ))}
        <div className="mt-4">
          <h2 className="fw-bold">Total: ${total.toLocaleString("es-CL")}</h2>
          <button className="btn btn-dark mt-2">Pagar 💳</button>{" "}
        </div>
      </div>
    </div>
  );
};

export default Cart;
