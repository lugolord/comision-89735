import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { serverTimestamp } from 'firebase/firestore'
import { createOrder } from '../firebase/db'

function Checkout () {
  const { cart } = useContext(CartContext)

  const handleCreateOrder = (e) => {
    e.preventDefault()

    const form = e.target
    const name = form.name.value
    const phone = form.phone.value
    const mail = form.mail.value
    const address = form.address.value

    if (cart.length > 0) {
      createOrder({
        name,
        phone,
        mail,
        address,
        items: cart,
        time: serverTimestamp()
      })
    }

  }

  return (
    <div>
      <form className='flex flex-col' onSubmit={handleCreateOrder}>
        <input id='name' type="text" placeholder='Pepito Perez' required />
        <input id='phone' type="text" placeholder='+5491123434556' required />
        <input id='mail' type="email" placeholder='pepito@gmail.com' required />
        <input id='address' type="text" placeholder='Konoha 123, BSAS' required />
        <button>finalizar compra 🎉</button>
      </form>
    </div>
  )
}

/* 
 quiero mandar los productos que compro al usuario
 quiero mandar los datos del form
 la hora en la que se realizo la orden
*/

export default Checkout
