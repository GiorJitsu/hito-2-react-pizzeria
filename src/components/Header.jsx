import './Header.css'

const Header = () => {
  return (
    <header className="header-hero d-flex align-items-center text-center text-white">
      <div className="overlay"></div>

      <div className="content mx-auto px-4">
        <h1 className="display-5 fw-bold">Pizzería Mamma Mía!</h1>
        <p className="fs-5 mb-4">¡Traemos las mejores pizzas que podrás encontrar!</p>
      </div>
    </header>
  );
};

export default Header;
