
import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import ProductList from "../../components/ProductList/ProductList"


function ProductsPage() {
    {
        const [products, setProducts] = useState([])
        const [searchParams, setSearchParams] = useState()
        
        const url = searchParams ? `https://dummyjson.com/products/search?q=${searchParams}` : "https://dummyjson.com/products";
      
        useEffect(() => {
          
          fetch(url)
            .then(res => {return res.json()})
            .then(data => setProducts(data.products))
        }, [searchParams])
      
        return (
          <div className="products-page" >
            <h1 className="products-page__title">Products</h1>
      
            <input type="text" value={searchParams} 
            onChange={e=>setSearchParams(e.target.value)}
              placeholder="poisk" className="products-page__search"
            />
            <ProductList products={products} />
          </div>
        )
      }

}

export default ProductsPage








