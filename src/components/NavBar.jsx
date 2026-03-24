import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <a className="navbar-brand" href="#">TecnoShop</a>
      <div className="navbar-nav me-auto">
        <a className="nav-link" href="#">Placas de Video</a>
        <a className="nav-link" href="#">Procesadores</a>
        <a className="nav-link" href="#">Networking</a>
      </div>
      {/* ACA SE VINCULA EL CARRITO */}
      <CartWidget />
    </nav>
  );
};

export default NavBar;