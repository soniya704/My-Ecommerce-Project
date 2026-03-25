import React from 'react'
import { Navbar } from './Navbar';
import { IoMdArrowForward } from "react-icons/io";
import { Link } from 'react-router';
import laptop from '../assets/laptop.webp'
import headphone from '../assets/headphone.webp';
import { Ri24HoursFill } from "react-icons/ri";
import { FaDollarSign } from "react-icons/fa";
import { TbCirclePercentage } from "react-icons/tb";
import { FiHeadphones } from "react-icons/fi";
import { product } from '../assets/item';
import { IoCartOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import { IoIosHeartEmpty } from "react-icons/io";
import { BsCurrencyDollar } from "react-icons/bs";
import { IoArrowForwardOutline } from "react-icons/io5";
import { HomeProduct } from './HomeProduct';

export const Home = ({view, detail, close, setClose, addToCart }) => {
  return (
    <>
    <HomeProduct detail={detail} close={close} setClose={setClose}/>

    
      <div className='w-[100%] bg-[#e3edf6] px-[30px] px-[40px] '>
        <div className='flex justify-between items-center grid sm:grid-cols-1 md:grid-cols-2'>
          <div className='mt-[2%] ml-[10%]'>
            <h2 className='text-4xl'>The best collection available 
              <span> of 2025!</span> </h2>
            <div className='flex items-center mt-2 bg-blue-800 text-white px-[10px] 
          py-[10px] w-40 rounded'>
              <Link to='/product' className='flex text-xl gap-2'>Shop Now <IoMdArrowForward className='mt-1 text-2xl' /></Link>
            </div>
          </div>
          <div>
            <img src={laptop} alt='' />
          </div>
        </div>
      </div>

      <div className='mt-5 px-[30px] py-[20px] ml-2 flex justify-between flex-wrap sm:flex-wrap'>
        <div className='max-w-[100%] '>
          <div className='w-43 h-40 px-[44px] py-[20px]  bg-[#ecf2f7] rounded-full overflow-hidden mt-5 '>
            <img src='https://m.media-amazon.com/images/I/71M7tXAPK7L._AC_SX466_.jpg' className='transition-all duration-500 hover:scale-[1.5]' alt='' />
          </div>
          <p className='mt-8 text-black ml-10'>23 product</p>
        </div>

        <div className='max-w-[100%]'>
          <div className='w-44 h-40 px-[50px] py-[10px]  bg-[#ecf2f7] rounded-full overflow-hidden items-center'>
            <img src='https://m.media-amazon.com/images/I/61UnzIc+97L._AC_SX300_SY300_QL70_FMwebp_.jpg' className='transition-all duration-500 hover:scale-[1.5] mt-5' alt='' />
          </div>
          <p className='mt-8 text-black ml-10'>17 product</p>
        </div>

        <div className='max-w-[100%]'>
          <div className='w-47 h-40 px-[50px] py-[10px] bg-[#ecf2f7]  rounded-full overflow-hidden mt-5 '>
            <img src='https://m.media-amazon.com/images/I/61t6uKPIumL._AC_SX466_.jpg' className='transition-all duration-500 hover:scale-[1.5] mt-5' alt='' />
          </div>
          <p className='mt-8 text-black ml-10'>10 product</p>
        </div>
        <div className='max-w-[100%]'>
          <div className='w-44 h-40 px-[40px] py-[10px]  bg-[#ecf2f7]  rounded-full overflow-hidden mt-5 '>
            <img src={headphone} className='transition-all duration-500 hover:scale-[1.5]' alt='' />
          </div>
          <p className='mt-8 text-black ml-10'>15 product</p>
        </div>

      </div>

      <div className=''>
        <div className='w-[100%] px-[20px] py-[30px] flex flex-wrap justify-between sm:flex-wrap'>
          <div className='max-w-[100%] bg-[#ecf2f7] px-[40px] py-[10px] flex justify-between items-center rounded-2xl mt-5 mb-5 '>
            <div className=''>
              <Ri24HoursFill className='text-4xl  text-orange-500' />
            </div>
            <div>
              <h3 className='ml-2 text-xl font-bold'>Free Shipping</h3>
              <p className='ml-2 text-xl font-bold'>Order above $1000</p>
            </div>
          </div>

          <div className='max-w-[100%] bg-[#ecf2f7] px-[40px] py-[10px] flex items-center rounded-2xl mt-5 mb-5'>
            <div className=''>
              <FaDollarSign className='text-4xl  text-orange-500' />
            </div>
            <div>
              <h3 className='ml-2 text-xl font-bold'>Return & Refund</h3>
              <p className='ml-2 text-xl font-bold'>Money  Back Gurantee</p>

            </div>
          </div>

          <div className='max-w-[100%] bg-[#ecf2f7] px-[40px] py-[10px] flex items-center rounded-2xl mt-5 mb-5 '>
            <div>
              <TbCirclePercentage className='text-4xl text-orange-500' />
            </div>
            <div>
              <h3 className='ml-2 text-xl font-bold'>Member Discount</h3>
              <p className='ml-2 text-xl font-bold'>On Every Order</p>

            </div>
          </div>

          <div className='max-w-[100%] bg-[#ecf2f7] px-[40px] py-[10px] flex items-center rounded-2xl '>
            <div>
              <FiHeadphones className='text-4xl text-orange-500' />
            </div>
            <div>
              <h3 className='ml-2 text-xl font-bold'>Customer Support</h3>
              <p className='ml-2 text-xl font-bold'>Every Time Call support</p>
            </div>
          </div>
        </div>
      </div>



      <div className=''>
        <h2 className='text-4xl mb-2 text-black font-bold ml-8'>Top Products</h2>
        <div className='flex justify-between flex-wrap px-[35px] py-[20px]'>
          {product.map((curElm) => {
            return (
              <div key={curElm.id} className='w-[300px] h-[500px] px-[10px]
               py-[20px] overflow-hidden transition-all duration-500 border 
               border-[#e8e0e0] mb-[20px] border-b-2 group hover:shadow-2xl'>
                <div className='relative'>
                  <img src={curElm.image} alt={curElm.title} className='w-[250px]
                   h-[250px] mr-[50px]'/>
                  <div className='right-0 top-0 z-10 flex flex-col list-none absolute hidden px-[10px] py-[10px] group-hover:inline-block transition-all duration-200 text-2xl shadow-lg'>
                    <li className='text-2xl  bg-white text-black'
                     onClick={() => addToCart(curElm)}><IoCartOutline /></li>
                    <li className='text-2xl bg-white text-black' onClick={() => view(curElm)}><IoEyeOutline />
                    </li>
                    <li className='text-2xl bg-white text-black'><IoIosHeartEmpty /></li>

                  </div>
                </div>
                <div className='mt-8'>
                  <p className='text-[#9a9a9a] text-xl'>{curElm.category}</p>
                  <h3 className='mt-2 text-2xl text-[#010f1c] hover:text-blue-800'>{curElm.title.substring(0, 30)}</h3>
                  <h4 className='mt-2 hover:text-blue-800 text-xl'>$ {curElm.price}</h4>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className=' w-[100%]  sm:px-[10px] md:px-[20px] py-[30px] '>
        <div className='grid sm:grid-cols-1 md:grid-cols-2 justify-between bg-blue-800 px-8 py-7 rounded-2xl text-white  items-center'>
          <div className='mt-[10%] sm:ml-10 md:ml-5 '>
            <h4 className='text-[#e3edf6] text-2xl font-bold'> LATEST ADDED COLLECTION</h4>
            <h3 className='text-4xl mt-5 mr-[20%]'>Stylish product available - 2025</h3>
            <p className='flex mt-5 text-2xl'><BsCurrencyDollar className='text-2xl mt-1 font-bold'/> 887</p>
            <div className='bg-blue-400 px-[10px] py-[10px] w-40 mt-2 hover:bg-blue-500 rounded'>
            <Link to='/product' className='flex text-xl gap-2 rounded  '>Shop Now <IoArrowForwardOutline className='text-2xl' /></Link>
            </div>
          </div>
          <div>
            <img src={laptop} alt='' />
          </div>
        </div>
      </div>
    </>
  )
}
