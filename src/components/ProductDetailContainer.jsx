import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProductDetail } from '../firebase/db'
import ProductDetail from './ProductDetail'

function ProductDetailContainer () {
  const [product, setProduct] = useState()
  const { id } = useParams()

  useEffect(() => {
    getProductDetail(id)
      .then(prod => setProduct(prod))
  }, [id])

  return (
    <ProductDetail product={product} />
  )
}

export default ProductDetailContainer
