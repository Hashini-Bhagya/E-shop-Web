import { ShoppingCart, User } from 'lucide-react';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import logo from '../assets/images/flowershop.jpg';


function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const handleUser = () => {
        setIsOpen(!isOpen);
    };

  return <header className='bg-white shadow-md'>
    <>
      <div className='py-4 shadow-md'>
        <ul className='container mx-auto px-10 flex flex-wrap justify-between md:flex-row md:px-20 items-center'>
        <div className='flex gap-6'>
            <li>
               <Link to="/">Home</Link>
            </li>
            <li>
               <Link to="/">About</Link>
            </li>
            <li>
               <Link to="/">FAQs</Link>
            </li>
            <li>
               <Link to="/">Contact</Link>
            </li>
        </div>
         <div 
            className={`
              ${isOpen ? "absolute right-0 top-12 flex flex-col items-start gap-2 bg-white shadow-md rounded-md p-4 z-10" : "hidden"}
            `}
          >
            <li>
                <Link to="/">Sign</Link>
            </li>
            <li>
                <Link to="/">My Account</Link>
            </li>
        </div>
        <User size={40} className='bg-gray-200 text-black rounded-full p-2 cursor-pointer' 
        onClick={handleUser}/>
        </ul>
     </div>

     <nav className='flex justify-between items-center container mx-auto md:py-2 px-20'>
        <div className='flex items-center'>
            <Link to="/">
            <img 
              src={logo} 
              alt="Flowery Shop Logo" 
              className="w-16 h-16 rounded-full object-cover border-2 border-gray-300" // Updated classes here
            />
          </Link>
        </div>

        <form className='w-1/2 sm:block hidden'>
            <input type="text"
            placeholder='Search Product'
            className='bg-zinc-100 rounded-md border border-zinc-200 focus:outline py-3 px-3 w-full' />
        </form>

        <Link to={"/cart"}>
        <ShoppingCart size={40} className='bg-gray-200 text-black rounded-full p-2 cursor-pointer'/>
        </Link>
     </nav>
    
    </>

  </header>
}

export default Navbar