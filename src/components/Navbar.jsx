import { NavLink, Link } from 'react-router'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Navbar () {
  const { getCartQuantity } = useContext(CartContext)
  const quantity = getCartQuantity()

  return (
    <header className='flex justify-between p-3'>
      <input type="text" placeholder='buscar...' />
      <Link to='/' className='text-2xl font-bold uppercase'>Mercado Simple</Link>
      <nav className='flex gap-5'>
        <a href="">Shop</a>
        <NavLink to='/cart' className={({ isActive}) => isActive ? 'font-medium' : ''}>Cart {quantity}</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
