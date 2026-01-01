import React from 'react'

function Footer() {
  return (
    <div className='bg-gray-900  text-white py-10'>
      <div className='container mx-auto px-2'>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className='text-2xl font-bold mb-4'>BOOK STORE</h3>
            <p className='text-gray-400 text-sm'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quos impedit recusandae est iste quod voluptatibus non assumenda necessitatibus cumque pariatur ratione animi error id, voluptas sit, aliquam accusamus aspernatur expedita.</p>
          </div>

          <div>
            <h3 className='text-xl font-semibold mb-4'>Links</h3>
            <ul className='space-y-2 text-gray-400'>
              <li className='hover:text-white cursor-pointer'>Home</li>
              <li className='hover:text-white cursor-pointer'>Wishlist</li>
              <li className='hover:text-white cursor-pointer'>Cart</li>
            </ul>
          </div>

          <div>
            <h3 className='text-xl font-semibold mb-4'>Guides</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer">React</li>
              <li className="hover:text-white cursor-pointer">Tailwind</li>
              <li className="hover:text-white cursor-pointer">Footer</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <div className="flex flex-col space-y-3">
              <input type="text" placeholder='Enter your email' className='px-3 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500' />
              <button className='bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-800 transition'>Submit</button>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} BOOK STORE. All rights reserved.
        </div>
      </div>

    </div>

  )
}

export default Footer
