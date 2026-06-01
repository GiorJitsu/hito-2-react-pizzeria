const pizza = "🍕";
const eyes = "👀";
const carrito = "🛒";

const CardPizza = (props) => {
  return (
    <div className="container my-5">
      <div className="d-flex justify-content-center">
        <div className="card p-0" style={{ width: "30rem" }}>
          
          <div className="card-body">
            <img
            src={props.img}
            className="card-img-top m-0 p-0"
            alt="pizza"
            style={{ borderRadius: 5 }}
          />
            <h3 className="card-title">{props.title}</h3>
            <hr />
            <h4 className="text-center">Ingredientes:</h4>
            <p className="card-text text-center">
              {pizza} {props.ingredients}
            </p>
          </div>
          <hr />
          <h2 className="text-center">Precio: {props.price}</h2>

          <div className="card-body d-flex justify-content-between w-100">
            <button type="button" className="btn btn-outline-dark">
              {eyes} Ver Más
            </button>

            <button type="button" className="btn btn-dark">
              {carrito} Añadir
            </button>
</div>

        </div>
      </div>
    </div>
  );
};

export default CardPizza;