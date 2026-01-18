import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas/p001")
      .then((res) => res.json())
      .then((data) => setPizza(data))
      .catch((error) => console.error(error));
  }, []);

  if (!pizza) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src={pizza.img} alt={pizza.name} className="img-fluid" />
        </div>

        <div className="col-md-6">
          <h2 className="text-capitalize">{pizza.name}</h2>
          <p>{pizza.desc}</p>

          <h5>Ingredientes:</h5>
          <ul>
            {pizza.ingredients.map((ing, i) => (
              <li key={i}>🍕 {ing}</li>
            ))}
          </ul>

          <h4 className="fw-bold">
            Precio: ${pizza.price.toLocaleString("es-CL")}
          </h4>

          <button className="btn btn-dark mt-3">Añadir 🛒</button>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
