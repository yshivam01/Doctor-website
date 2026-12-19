import React from 'react'
import {assets} from '../assets/assets'
const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-600'>
        <p>CONTACT<span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center  md:flex-row gap-10 mb-28 text-sm'>

          <img className='w-full md:max-w-[320px]' src={assets.contact_image} alt=''/>

        <div className='flex flex-col justify-center items-start gap-5'>
           <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>
           <p  className=' text-gray-600'>54709 Willms Ststion</p>
            <p  className='text-gray-600'>Suite 350,Washington,USN</p>
            <p  className=' text-gray-600'>Tel:(412)334-3456</p>
            <p  className=' text-gray-600'>Email:bjkjefsb@gmail.com</p>
            <p  className='font-semibold text-lg text-gray-600'>CAREERS AT PRESCRIPTO</p>
            <p  className=' text-gray-600'>Learn more about our teams and job oprnings</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 '>Explore Jobs</button>
        </div>

      </div>
    </div>
  )
}

export default Contact