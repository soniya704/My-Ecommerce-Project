import React from 'react';
import aboutimg from '../assets/aboutimg.png'

export const About = () => {
  return (
    <>

    <div className='  grid md:grid-cols-2 sm:grid-cols-1
     sm:px-15 md:px-25 lg:px-35 py-[50px] justify-between'>
        <div className='mt-5 md:w-[80%] sm:w-[100%] '>
            <img src={aboutimg} alt='' className='w-[500px] '/>
        </div>
        <div className='md:w-[100%] px-2 sm:px-2 sm:w-[50%] '>
            <h2 className='md:text-4xl font-bold mt-2 sm:text-2xl'>About Us</h2>
            <div className='sm:w-[70px] md:w-full'>
            <p className='mt-5 font-medium '>Welcome to our store, your one-stop destination for fashion and electronics for the whole family. We offer a carefully curated collection of men’s, women’s, and kids’ clothing, along with the latest electronic gadgets—all designed to bring style, comfort, and convenience into your everyday life.</p>
            <p className='mt-5 font-medium'> Our mission is to provide high-quality products at affordable prices while delivering a seamless and enjoyable shopping experience. Whether you're updating your wardrobe or upgrading your tech, we are committed to helping you find exactly what you need with ease and confidence.</p>
            </div>
        </div>
    </div>
    </>
  )
}
