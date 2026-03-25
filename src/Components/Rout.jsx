import React from 'react'
import { Route, Routes } from 'react-router'
import { Home } from './Home'
import { Product } from './Product'
import { Cart } from './Cart'
import { About } from './About'
import { GrContact } from 'react-icons/gr'
import { Contact } from './Contact'

export const Rout = ({product, setProduct, detail, setDetail, close, setClose, view, cart, setCart, addToCart,}) => {
  return (
    <div className='sm:min-w-[640px] md:min-w-[768px] lg:min-w-[1024px] 
    xl:min-w-[1280px]'>
        <Routes>
            <Route path='/' element={<Home detail={detail} view={view} close={close} setClose={setClose} addToCart={addToCart}/>}/>
              <Route path='/product' element={<Product product={product} setProduct={setProduct} view={view} detail={detail} setDetail={setDetail} close={close} setClose={setClose} addToCart={addToCart}/>}/>
              <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>}/>
                  <Route path='/about' element={<About />}/>
                  <Route path='/contact' element={<Contact />}/>
        </Routes>
    </div>
  )
}
