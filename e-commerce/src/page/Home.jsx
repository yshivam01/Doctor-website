import React from 'react'
import Hero from '../components/Hero'
import LastestCollection from '../components/LastestCollection'
import Bestseller from '../components/Bestseller'
import OurPolicy from '../components/OurPolicy'
import Subscribe from '../components/Subscribe'

const Home = () => {
  return (
    <div>
        <Hero/>
        <LastestCollection/>
        <Bestseller/>
        <OurPolicy/>
        <Subscribe/>
    </div>
  )
}

export default Home