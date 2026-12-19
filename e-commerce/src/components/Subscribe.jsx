import React from 'react'

const Subscribe = () => {

    const Submithandler = (event) => {
        event.preventdefalut();

    }
  return (
    <div className='text-center py-2'>
            <p className='text-2xl  text-black font-semibold'>Subscribe now & get 20% off</p>
            <p className='text-gray-500 mt-3'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptates, iure!</p>
            <form onSubmit={Submithandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
                <input className='w-full sm:flex-1 outline-none ' type='Email' placeholder='Enter your email id' required />
                <button className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
            </form>
     </div>
    
  )
}

export default Subscribe