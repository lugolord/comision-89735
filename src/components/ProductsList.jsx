import ProductCard from './ProductCard'
import ProductsLayout from './ProductsLayout'
import CategoriesBar from './CategoriesBar'

function ProductsList ({ products }) {
  return (
    <div className='flex max-h-screen'>
      <CategoriesBar />
      <ProductsLayout>
        {products?.map(prod => <ProductCard prod={prod} key={prod.id} />)}   
      </ProductsLayout>
    </div>
  )
}


export default ProductsList
