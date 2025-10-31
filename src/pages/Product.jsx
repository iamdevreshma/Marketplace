import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'


const Product = () => {

const [products , setProducts] = useState([])

const fetchProducts = async()=>{
  const res = await fetch('https://dummyjson.com/products')
  const data = await res.json()
  setProducts(data.products)
}

useEffect(()=>{
  fetchProducts()
},[])

if (products.length === 0){
    return (
      <div className='min-h-[80vh] p-8 my-4'>
        <h1 className='text-center font-bold text-2xl'>Loading...</h1>

      </div>
  )
}

  return (
    <div className='min-h-[90vh]'>
        <h1 className='font-bold text-xl text-center text-gray-400 mt-5'>All Product</h1>
    <div className=' p-4 grid grid-cols-1 md:grid-cols-3 gap-4'>
     
     {
      products.map(Product=><ProductCard key = {products.id} Product={Product}/>)
     }
     
    </div>
    </div>
  )
}

export default Product