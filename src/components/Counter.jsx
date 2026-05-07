import { useState, useEffect } from 'react'

function Counter () {
  const [count, setCount] = useState(0)

  const handleSumar = () => {
    setCount(count + 1)
  }

  const handleRestar = () => {
    setCount(count - 1)
  }

  useEffect(() => {
    console.log('hola desde el efecto')

    return () => { // cleanup function/funcion de limpieza
      console.log('se desmonto el Counter')
    }
  }, [count]) // array de dependencias

  // [] -> el efecto se ejecuta 1 sola vez, en el montaje
  // [a, b] -> el efecto se va a ejecutar en el montaje y cuando cambia
  // de valor a o b
  // desmontaje -> hay que utilizar un cleanup function

  return (
    <div className='w-35 mt-5 ml-5 bg-amber-100'>
      <p className='text-center'>{count}</p>
      <div className='gap-3 flex'>
        <button 
          className='bg-red-400 px-2 py-3 rounded'
          onClick={handleRestar}
        >
          restar
        </button>
        <button
          className='bg-green-400 px-2 py-3 rounded'
          onClick={handleSumar}
        >
          sumar
        </button>
      </div>
    </div>
  )
}

export default Counter
