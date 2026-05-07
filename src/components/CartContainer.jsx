import CartItem from './CartItem'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router'

function CartContainer () {
  const { cart } = useContext(CartContext)
  const navigate = useNavigate()

  return (
    <div>
      <h2 className='p-5 text-4xl font-medium uppercase'>cart summary</h2>
      <div className='flex'>
        <div className='w-1/2 p-5'>
          {cart.map(prod => <CartItem product={prod} key={prod.id} />)}
        </div>
        <div className='w-1/2'>
          <button onClick={() => navigate('/checkout')}>ir al checkout</button>
        </div>
      </div>
    </div>
  )
}

export default CartContainer

