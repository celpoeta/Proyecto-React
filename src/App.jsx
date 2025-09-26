import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header/Header'
import ProductGrid from './components/Product/ProductGrid'
import useProducts from './hooks/useProducts'

function App() {
  const { products, loading, error } = useProducts();
  if (loading) return <p>Cargando...</p>
  if (error) return <p>{error}</p>

  return (
    <>
      <Header />
      <ProductGrid products={products} />

    </>
  )
}

export default App
