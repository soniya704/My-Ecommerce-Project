import React from 'react'
import logo from '../assets/logo.png';
import { RiFacebookFill } from "react-icons/ri";
import { RiInstagramLine } from "react-icons/ri";
import { BsTwitter } from "react-icons/bs";
import { BsYoutube } from "react-icons/bs";
import { Link } from 'react-router';


export const Footer = () => {
    return (
        <>
        <div className='w-[100%] bg-[#ecf2f7] px-[30px] py-[20px]'>
            <div className='flex justify-between w-[100%] flex-wrap sm:flex-wrap'>
                <div>
                    <Link to='/' className='w-[70px] flex items-center'>
                        <img src={logo} alt='' />
                        <p className='text-xl font-bold'>Onlineshop.</p>
                    </Link>
                    <div className='max-w-[35%]'>
                        <p className='mt-4 text-xl text-[#0f0f1c]'>We are a team of designer and developers that create high quality website</p>
                        <div className='flex mt-4 list-none'>
                            <li className='ml-5 px-[10px] py-[10px] shadow-lg hover:bg-blue-800 hover:text-white rounded'>
                                <RiFacebookFill className='text-xl'/></li>
                            <li className='ml-5 px-[10px] py-[10px] shadow-lg hover:bg-blue-800 hover:text-white rounded'><RiInstagramLine className='text-xl'/></li>
                            <li className='ml-5 px-[10px] py-[10px] shadow-lg hover:bg-blue-800 hover:text-white rounded'><BsTwitter className='text-xl'/></li>
                            <li className='ml-5 px-[10px] py-[10px] shadow-lg hover:bg-blue-800 hover:text-white rounded'><BsYoutube className='text-xl'/></li>

                        </div>
                    </div>
                </div>

                <div className='mt-[28px] mr-[100px]'>
                    <h3 className='text-black text-2xl font-bold'>My Account</h3>
                    <ul className='mt-2 ml-1'>
                        <li className='hover:text-blue-800'>Account</li>
                        <li className='hover:text-blue-800'>Order</li>
                        <li className='hover:text-blue-800'>Cart</li>
                        <li className='hover:text-blue-800'>Shipping</li>
                        <li className='hover:text-blue-800'>Return</li>
                    </ul>
                </div>

                <div className='mt-[28px] mr-[100px]'>
                    <h3 className='text-black text-2xl font-bold'>Pages</h3>
                    <ul className='mt-2 ml-1'>
                        <li className='hover:text-blue-800'>Home</li>
                        <li className='hover:text-blue-800'>About</li>
                        <li className='hover:text-blue-800'>Contact</li>
                        <li className='hover:text-blue-800'>Terma & Condition</li>

                    </ul>
                </div>
                </div>


            </div>
        </>
    )
}
