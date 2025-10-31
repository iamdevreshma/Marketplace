import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='min-h-[90vh] flex-col md:flex-row flex justify-center items-center bg-pink-100'>
        <div className='items-center flex flex-col w-full md:w-1/2'>
            <h1 className='font-bold text-3xl'>All Items are Available here</h1>
            <p className='font-semibold mt-4 text-gray-500 text-lg'>Online Shopping Mode</p>
             <Link className='w-40 bg-blue-500 mt-4 rounded-lg p-2 font-semibold text-white hover:bg-blue-600 cursor-pointer'to="/products">View More Product</Link>
        </div>
        <div className='flex items-center justify-center mt-10 w-full md:w-1/2'>
            <img className='h-65' src="https://i.pinimg.com/736x/dc/ae/66/dcae66764a7bd4d470bd2446f062b1ff.jpg" alt="" />
        </div>
    </div>
  )
}

export default Home