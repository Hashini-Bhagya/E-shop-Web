import React from 'react'
import logo from '../assets/images/flowershop.jpg';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
  <footer className='bg-slate-900 shadow-md'>
    <div className='container mx-auto px-4'>
        <div className='min-h-16'>
            <div className='flex justify-between items-center flex-col md:flex-row py-10'>
                <h2 className='text-4xl font-bold text-white'>Subscribe Our Flora Channel</h2>
                <form className='md:w-1/3 w-full mt-8 md:mt-0 relative'> 
                  <input type="text" placeholder='Enter Your Email' className='py-4 px-4 rounded shadow-md w-full' />
                  <button className='bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1 '>Submit</button>
                </form>
            </div>
        </div>
    </div>
     
     <div className='bg-slate-800 text-white py-8'>
        <div className='container mx-auto px-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10'>
                <div>
                    <img src={logo} className='my-4' />
                    <p>
                        We're ready to work together to get your products delivered on time. 
                        Subscribe to our newsletters to receive Lassana.com emails and be 
                        the first to know about exclusive offers, promotions, and more.
                    </p>
                    <div className='flex items-center gap-8 mt-5'>
                        <Facebook size={40}
                        className='bg-white text-black rounded-md p-2'/>
                    
                        <Twitter size={40}
                        className='bg-white text-black rounded-md p-2'/>
                    
                        <Youtube size={40}
                        className='bg-white text-black rounded-md p-2'/>
                    
                        <Instagram size={40}
                        className='bg-white text-black rounded-md p-2'/>
                    </div>
                </div>
                <div >
                    <h2 className='text-2xl font-semibold my-4'>Pages</h2>
                    <ul>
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
                    </ul>
                </div>
                <div>
                    <h2 className='text-2xl font-semibold my-4'>categories</h2>
                    <ul>
                        <li>
                          <Link to="/">Best Selling</Link>
                      </li>
                        <li>
                          <Link to="/">Birthday</Link>
                       </li>
                       <li>
                        <Link to="/">Occasion</Link>
                      </li>
                       <li>
                      <Link to="/">Flower Type</Link>
                       </li>
                       <li>
                      <Link to="/">Flower Colour</Link>
                       </li>
                    </ul>
                </div>
                <div>
                    <h2 className='text-2xl font-semibold my-4'>Contact</h2>
                    <p>
                        No 20, Colombo , Sri Lanka
                    </p>
                    <p>
                        071-2494773
                    </p>
                </div>
            </div>
        </div>
     </div>

     <div className='container mx-auto text-center py-4 text-white'>
        <p>Copyright @copy: 2025 OnlineTtuts</p>
     </div>


  </footer>

  )
}

export default Footer