import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

function ProductDetailPage() {
  const {id} = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => {return res.json()})
      .then(data => setProduct(data))
  }, [id])

  if (!product) return null;

  return (
    <div>
      <h1 className="product-card__title">{product.title}</h1>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__price">{product.price}</p>
      <p className="product-card__discount">{product.discountPercentage}</p>
      <p className="product-card__rating">{product.rating}</p>
      <p className="product-card__stock">{product.stock}</p>
      <p className="product-card__brand">{product.brand}</p>
      <p className="product-card__category">{product.category}</p>
      <p className="product-card__weight">{product.weight}</p>
      <p className="product-card__availability">{product.availabilityStatus}</p>
    </div>
  )
}

export default ProductDetailPage

