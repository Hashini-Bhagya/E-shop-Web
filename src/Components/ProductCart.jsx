import React from 'react'
import { Link } from 'react-router-dom'

function ProductCart({products}) {
  return (
  <Link>
  <div className='shadow-lg rounded-md cursor-pointer'>
      <img 
          src={products.image} 
          className='w-full h-75 object-cover'
        />
        <div className='bg-gray-50 p-4'>
            <h2 className='text-lg font-semibold my-4'>{products.title.substring(0,20) + "..."}</h2>
            <p className='text-sm text-zinc-500 border-b-2'>{products.description.substring(0,50) + "..."}</p>
            <div className='flex justify-between mt-4 items-center'>
                <p className='text-xl font-semibold'>LKR {products.price}</p>
                <p>View Details</p>
            </div>
        </div>
  </div>
  </Link>
  );
}

export default ProductCart