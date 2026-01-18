import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header-container text-center text-white d-flex flex-column justify-content-center align-items-center">
      <div className="overlay"></div>
      <div className="content">
        <h1>¡Pizzería Mamma Mia!</h1> {/* [cite: 26] */}
        <p>¡Tenemos las mejores pizzas que podrás encontrar!</p>{" "}
        {/* [cite: 27] */}
        <hr className="w-50 mx-auto" />
      </div>
    </header>
  );
};

export default Header;
