import React from 'react'
import Home from './page/Home'
import Product from './page/Product'
import Collection from './page/Collection'
import Cart from './page/Cart'
import PlaceOrder from './page/PlaceOrder'
import Orders from './page/Orders'
import Login from './page/Login'
import About from './page/About'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Contact from './page/Contact'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:ps-[9vw]'>
        <Navbar/>
        <SearchBar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product' element={<Product />} />
        <Route path='/product/:id' element={<Product />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App