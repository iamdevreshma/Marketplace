import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({Product}) => {
  return (
    <Link to={`/Products/${Product.id}`}>
   <div className=' bg-gray-200 hover:scale-110 duration-125 border mt-4 border-gray-300 hover:bg-blue-200 shadow-md p-4 flex items-center justify-center flex-col space-y-2 cursor-pointer'>
        <img className='h-60' src= {Product.images} />
         <h1 className='font-bold text-2xl'>{Product.title}</h1>
         <h2 className='font-semibold text-lg text-gray-400'>Price:${Product.price}</h2>
      </div>
      </Link>
  )
}


export default ProductCard