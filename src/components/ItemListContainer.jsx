const ItemListContainer = ({ greeting }) => {
  return (
    <div className="container mt-5">
      <div className="alert alert-secondary text-center p-5">
        <h1 className="display-4">{greeting}</h1>
      </div>
    </div>
  );
};

export default ItemListContainer;