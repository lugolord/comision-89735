import ProductsList from './ProductsList'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProducts, getProductsByCategory } from '../firebase/db'

function ProductsContainer () {
  const [products, setProducts] = useState([])
  const { categoryName } = useParams()
      
  useEffect(() => {
    if (categoryName) {
      getProductsByCategory(categoryName)
        .then(prods => setProducts(prods))
    } else {
      getProducts()
        .then(prods => setProducts(prods))
    }
  }, [categoryName])

  return <ProductsList products={products} />
}

export default ProductsContainer
