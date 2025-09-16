import React from 'react'
import ProduuctGrid from '../Components/ProduuctGrid';
import Footer from '../Components/Footer';

const categories = [
    'All',
    'Best Selling',
    'Birthday',
    'Occasion',
    'Flower Type',
    'Flower Colour'
];

function Home2() {
  return (
    <div>
    <div className='bg'></div>
    <div className='container mx-auto my-10 px-4'>
      <div className='flex gap-4'>
        {categories.map((cat) => {
          return (
            <button className='bg-gray-300 py-2 px-4 rounded-md text-black active:scale-105 hover:bg-zinc-400 transition-all ease-in' key={cat}>
              {cat}</button>
          )
        })}
      </div>
      
      <ProduuctGrid />

    </div>

    <Footer />
    </div>
  )
}

export default Home2