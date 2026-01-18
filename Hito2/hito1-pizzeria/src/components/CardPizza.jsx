import React from "react";

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card h-100">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title fw-bold text-capitalize">Pizza {name}</h5>
        <hr />
        <p className="card-text text-center">
          <strong>Ingredientes:</strong>
        </p>

        <ul className="list-group list-group-flush text-center">
          {ingredients.map((ingredient, index) => (
            <li
              key={index}
              className="list-group-item border-0 pt-0 text-capitalize"
            >
              🍕 {ingredient}
            </li>
          ))}
        </ul>
        {/* ---------------------------------------------- */}
      </div>
      <div className="card-footer text-center bg-white">
        <h4 className="fw-bold pb-2">
          Precio: ${price.toLocaleString("es-CL")}
        </h4>
        <div className="d-flex justify-content-around">
          <button className="btn btn-light border border-dark">
            Ver Más 👀
          </button>
          <button className="btn btn-dark">Añadir 🛒</button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
