import React from 'react'
import {assets} from '../assets/assets'
const About = () => {
  return (
    <div>
         <div className='text-center text-2xl pt-10 text-gray-600'>
          <p>ABOUT<span className='text-gray-700 font-medium'>US</span></p>
          </div>

          <div className='my-10 flex flex-col md:flex-row gap-12'>
            <img className='w-full md:max-w-[320px]' src={assets.about_image} alt=''/>

          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
           <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa, deleniti delectus? Placeat autem rerum vel. Voluptatem architecto illo tempore! Quas deleniti perspiciatis id non aut.</p>
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae, minima numquam accusamus amet corporis eligendi sint, quisquam quaerat rerum quo ab ea aperiam cum. Ex.</p>
           <b className='text-gray-800'>Our Vision</b>
           <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia autem aut veritatis, sunt dolores ratione. Tempora illum, assumenda ipsa ullam atque distinctio saepe nihil est!</p>
          </div>
       </div>

       <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-800 font-semibold'>CHOOSE US</span></p>
       </div>

       <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursir-pointer'> 
          <b>Efficiency:</b>
          <p> Streamlined apponitment scheduling that fits into your busy lifestyle.</p>
        </div>

         <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursir-pointer'>
           <b>Convenience:</b>
          <p>Access to a network of trusted healthcare professionals in your area.</p>
         </div>

          <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursir-pointer'> 
           <b>Personalization:</b>
          <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
          </div>
       </div>
    </div>
  )
}

export default About