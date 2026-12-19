import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
 <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
      {/*--- LEFT SECTION------*/}
      <div>
        <img className='mb-5 w-40' src={assets.logo} alt=''/>
        <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Delectus, nobis cupiditate? Alias, quidem vel nemo voluptatem, corporis cumque possimus eveniet dicta ipsam qui, architecto dolores?</p>
      </div>
            {/*--- CENTER SECTION------*/}
      <div>
        <p className='text-xl font-medium mb-5'>COMPAY</p>
        <ul className='flex flex-col gap-2 text-gray-600 cursor-pointer'>
          <li>Home</li>
          <li>About us</li>
          <li>Contact us</li>
          <li> Privacy policy</li>
        </ul>
      </div>
            {/*--- RIGHT SECTION------*/}
      <div>
        <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
        <ul className='flex flex-col gap-2 text-gray-600'>
          <li>+91 234-576-876-8</li>
          <li>dhgfihg@gmail.com</li>
        </ul>
      </div>
    </div>
       {/*--- COPYRIGHT SECTION------*/}
      <div>
        <hr/>
        <p className=' py-4 text-sm text-center'>Copyright 2026@ E-commrece - All Right Reserved.</p>
      </div>
</div>
  )
}

export default Footer