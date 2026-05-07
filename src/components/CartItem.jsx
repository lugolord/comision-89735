function CartItem ({ product }) {
  return (
    <div className='flex gap-3'>
      <img src={product.url} className='size-10 bg-amber-200' />
      <div>
        <p>{product.name}</p>
        <p>{product.description}</p>
        <button>remove</button>
        {/* <p>qty 0</p> */}
      </div>
    </div>
  )
}

export default CartItem
