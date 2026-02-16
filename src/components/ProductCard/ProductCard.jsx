import { Link } from "react-router-dom";
import './ProductCard.css'

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`}>
      <div className='product-card'>
        <img className="product-card__image" src={product.thumbnail}/>
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__price">{product.price}</p>
        <p className="product-card__category">{product.category}</p>
        <p className="product-card__brand">{product.brand}</p>
      </div>
    </Link>
  )
}

export default ProductCard
