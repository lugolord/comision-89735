import { useNavigate } from 'react-router'

function ProductCard ({ prod }) {
  const navigate = useNavigate()

  return (
    <div onClick={() => navigate(`/product/${prod.id}`)} className='flex flex-col gap-5'>
      <img src={prod.url} alt={prod.name} className='bg-gray-200' />
      <p>{prod.category}</p>      
      <p className='font-medium'>{prod.name}</p>
      <p className='font-medium'>${prod.price}</p>     
    </div>
  )
}

export default ProductCard
