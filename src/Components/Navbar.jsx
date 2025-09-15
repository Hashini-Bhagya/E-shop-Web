import { User } from 'lucide-react';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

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
    
    </>

  </header>
}

export default Navbar