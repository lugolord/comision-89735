import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { getCategories } from '../firebase/db'

function CategoriesBar () {
  const [categories, setCategories] = useState([])
        
  useEffect(() => {
    getCategories()
      .then(cats => setCategories(cats))
  }, [])

  return (
    <aside className='w-[15%] flex flex-col gap-5 p-5'>
      <h3 className='uppercase font-medium'>categorias</h3>
      <ul className='flex flex-col gap-3'>
        {categories.map(category => (
          <Link to={`/category/${category}`} key={category}>{category}</Link>
        ))}
      </ul>
    </aside>
  )
}

export default CategoriesBar
