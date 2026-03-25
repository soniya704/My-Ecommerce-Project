import React, { useState } from 'react'
import { RiTruckLine } from "react-icons/ri";
import logo from '../assets/logo.png'
import { LuUserRound } from "react-icons/lu";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoBagOutline } from "react-icons/io5";
import { GrLogin } from "react-icons/gr";
import { Link, Links } from 'react-router';
import { TbLogout2 } from "react-icons/tb";
//import { useAuth0 } from '@auth0/auth0-react';

export const Navbar = ({ searchBtn }) => {
  const [search, setSearch] = useState()

  // const { loginWithRedirect,logout, user, isAuthenticated,} = useAuth0();
  return (
    <>

      <div className='sm:min-w-[640px] md:min-w-[768px] lg:min-w-[1024px] xl:min-w-[1280px]'>
        <div className='free px-2 py-2 w-[100%] bg-[#010f1c] flex text-white '>
          <div className="icon text-[#f3b123] ml-[20px] text-2xl ">
            <RiTruckLine />
          </div>
          <p className='mr-8 text-[#f9f6f7] ml-[8px] text-xl font-normal'>Free shopping when shopping upto $1000</p>
        </div>
       
          <div className='bg-gray-200 text-black  '>
            <div className='flex items-center justify-between px-[30px] py-[10px] sm:px-[10px] sm:py-[5px] '>
              <Link to='/' className="logo w-[70px] flex items-center sm:w-[50px] " >
                <img src={logo} alt='' />
                <p className='font-bold text-sm sm:text-xl'>Onlineshop.</p>
              </Link>

              <div className='pl-12 flex hidden lg:block'>
                <input type='text' placeholder='Enter your product name' className='border border-black px-[40px] py-[11px] w-[250px]
                 outline-none rounded  ' value={search} autoComplete='off'
                  onChange={(e) => setSearch(e.target.value)} />
                <button className='bg-blue-800 text-white px-[30px] py-[11px] font-bold rounded' onClick={() => searchBtn(search)}>Search</button>
              </div>
              <div className="icon flex items-center justify-between">
                <div className="account flex items-center ml-7 sm:ml-15">
                  <div className="user_icon">
                    <LuUserRound />
                  </div>
                  <p>Hello, user</p>
                </div>
                <div className="second_icon flex items-center ml-7">
                  <div className='flex gap-2 text-2xl'>
                    <Link to='/'> <IoIosHeartEmpty /></Link>
                    <Link to='/cart'> <IoBagOutline /></Link>

                  </div>
                </div>
              </div>

              {/*} <div className='text-2xl mr-8'>
                <button onClick={() => loginWithRedirect()}><GrLogin /></button>
              <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}><TbLogout2 /></button>
            
            </div> */}

            </div>
          </div>

          <div className='flex justify-between gap-2'>
            <ul className='flex items-center gap-4 ml-5 sm:ml-10'>
              <li>
                <Link to='/' className='link text-xl'>Home</Link>
              </li>
              <li>
                <Link to='/about' className='link text-xl'>About</Link>
              </li>
              <li>
                <Link to='/contact' className='link text-xl'>Contact</Link>
              </li>
              <li>
                <Link to='/product' className='link text-xl'>Product</Link>
              </li>
            </ul>
            <div className='text-xl sm:text-2xl mr-8 flex ml-2'>
              <button className='mr-5 outline-none text-2xl border-none bg-none cursor-pointer' onClick={() => loginWithRedirect()}><GrLogin /></button>
              <button className='mr-5 outline-none text-xl border-none bg-none cursor-pointer' onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}><TbLogout2 /></button>

            </div>
          </div>


        </div>
     
    </>
  )
}
