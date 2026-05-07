import { BrowserRouter, Routes, Route } from 'react-router'
import Navbar from '../components/Navbar'
import ProductsContainer from '../components/ProductsContainer'
import ProductDetailContainer from '../components/ProductDetailContainer'
import CartProvider from '../context/CartProvider'
import CartContainer from '../components/CartContainer'
import Checkout from '../components/Checkout'

function AppRouter () {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<ProductsContainer />} />
          <Route path='/category/:categoryName' element={<ProductsContainer />} />
          <Route path='/product/:id' element={<ProductDetailContainer />} />
          <Route path='/cart' element={<CartContainer />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='*' element={<div>no existe esta pagina</div>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default AppRouter
