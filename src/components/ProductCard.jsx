
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>

      <p>Цена: ${product.price}</p>

      <p>Категория: {product.category}</p>

      <p>Рейтинг: {product.rating}</p>
    </div>
  );
}

export default ProductCard;
