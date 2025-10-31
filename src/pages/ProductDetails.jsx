import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

const params = useParams()

const [product , setProducts] = useState({})

const getProduct = async(id) =>{
  const response = await fetch(`https://dummyjson.com/products/${id}`)
  const data = await response.json()
  setProducts(data)
}

useEffect(()=>{
  getProduct(params.id)
},[params.id])

  return (
    <div className='min-h-[90vh] p-8'>
      <div className="my-6 text-center font-bold">Product Details</div>
        <div className="border border-gray-300 rounded-md p-4 bg-gray-200 hover:bg-purple-300 hover:shadow-xl cursor-pointer hover:scale-110 duration-150 flex flex-col md:flex-row w-full">

           <div className='w-full md:w-1/2 flex items-center justify-center'>
          <img className='h-70' src= {product.images} />
        </div>
        <div className='w-full md:w-1/2 my-4 md:my-0'>
       
          <h1 className='font-bold text-2xl my-4'>{product.title}</h1>
           <h1 className='text-lg font-'>rating: {product.rating}⭐⭐⭐⭐⭐</h1>
           <h2 className='text-lg font-bold mt-3'> Price: ${product.price}</h2>
            <h3 className='text-md font-semibold mt-3'>Category:-{product.category}</h3>
         <h4 className='text-md font-semibold mt-3'>Brand: {product.brand}</h4>
          <p className='text-md text-gray-500 my-4'> {product.description}</p>
         
       
        <button className='bg-emerald-400 font-bold text-white w-full rounded-md hover:bg-emerald-600 cursor-pointer p-1 my-4'>Add To Cart</button>
        </div>
    </div>
        </div>
       
  )
}



export default ProductDetails