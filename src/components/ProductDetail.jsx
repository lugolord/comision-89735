import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function ProductDetail ({ product }) {
  const { addToCart } = useContext(CartContext)

  return (
    <div className='flex flex-col md:flex-row gap-5 p-10'>
      <div className='md:w-1/2'>
        <img className='bg-gray-200 md:w-4/5' src={product?.url} alt="" />
      </div>
      <div className= 'md:not-target:w-1/2 flex flex-col gap-8'>
        <h2 className='text-4xl font-medium'>{product?.name}</h2>
        <p className='font-medium'>${product?.price}</p>
        <p>{product?.description}</p>
        <button 
          className='bg-black text-white w-full py-3'
          onClick={() => addToCart(product)}
        >
          add to cart
        </button>
      </div>
    </div>
  )
}

export default ProductDetail
