function ProductItem({ product }) {
  return (
    <div className="product-card">
      <span className="badge">{product.category}</span>
      <img src={product.image} alt={product.name} />
      <div className="product-content">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price"><span className={product.price > 300 ? "rouge" : "vert"}>{Number(product.price).toFixed(2)} €</span></p>
        {/* <button className="btn">Ajouter au panier</button> */}
      </div>
    </div>
  );
}

export default ProductItem;
