function ProductsLayout ({ children }) {
  return (
    <div className='w-[85%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-3 overflow-auto'>
      {children}
    </div>
  )
}

export default ProductsLayout
