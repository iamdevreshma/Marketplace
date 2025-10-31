import React from 'react'

const Navbar = () => {
  return (
      <nav className='bg-purple-500 p-2 shadow-xl flex items-center justify-between font-semibold text-lg text-white px-5'><a href="/"><h1 className='font-bold text-2xl text-white'>My Store items</h1></a>
      <ul className='flex gap-4'>
      
        <li>
          <a href="/Products">Products</a>
        </li>
        <li>
          <a href="/Cart">Cart</a>
        </li>
      </ul>
      </nav>
  )
}

export default Navbar