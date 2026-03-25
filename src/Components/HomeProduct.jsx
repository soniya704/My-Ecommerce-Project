import React from 'react'
import { IoMdCloseCircleOutline } from "react-icons/io";

export const HomeProduct = ({ product, setProduct, detail, setDetail, close, setClose, view }) => {
    return (
        <div>
            {close ?
                <div className=' w-[100%] h-[120%] px-[40px] py-[30px]  z-10 mt-10  fixed bg-gray-100 mt-[-20%]  hidden lg:block ' >
                    <div className='  w-[1200px] h-[600px] mt-[7%] ml-[8%] px-[40px] py-[30px] bg-white rounded shadow-2xl'>
                        <button className='ml-[100%] bg-none outline-none border-none text-2xl cursor-pointer' onClick={() => setClose(false)}>
                            <IoMdCloseCircleOutline />
                        </button>
                        {detail.map((curElm) => {
                            return (
                                <div key={curElm.id} className='max-w-[100%] flex 
                                px-[40px] py-[30px] mt-4'>
                                    <div className='w-[400px] h-[350px]  px-[30px] py-[20px] bg-[#f1f1f1]'>
                                        <img src={curElm.image} alt={curElm.title} className='w-[250px] h-[250px]' />
                                    </div>
                                    <div className='ml-8 mt-4'>
                                        <h4 className='text-xl font-medium text-[#9a9a9a] tracking-normal uppercase'>{curElm.category}</h4>
                                        <h2 className='text-2xl mt-10 text-[#010f1c] tracking-normal capitalize'>{curElm.title}</h2>
                                        <p className='text-[#4a4a4a] mt-2'>A Screen Everyone will love, Weather Your Family is Streaming or fashnabe video chatting with friends Tablet A8</p>
                                        <h3 className='text-2xl mt-4 text-[#010f1c] tracking-normal'>${curElm.price}</h3>
                                        <button className='bg-black text-white text-xl outline-none px-[58px] py-[15px] mt-10 border-none transition-all duration-500 rounded hover:bg-blue-800'>Add to Cart</button>
                                    </div>
                                </div>
                            )

                        })}
                        <div className="productbox"></div>
                    </div>
                </div> : null
            }

        </div>
    )
}
