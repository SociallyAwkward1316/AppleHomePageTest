import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ProductColumn from './components/ProductColumn'
import Lowerproduct from './components/LowerProduct'

function App() {
  

  return (
    <>
      <Navbar />
      <ProductColumn />
      <Lowerproduct />
    </>
  )
}

export default App
