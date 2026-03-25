import React from 'react'
import { IoCartOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import { IoIosHeartEmpty } from "react-icons/io";
import { productDetail } from '../assets/item';
import { IoMdCloseCircleOutline } from "react-icons/io";

export const Product = ({ product, setProduct, detail, setDetail, close, setClose, view, addToCart }) => {

    const filterProduct = (product) => {
        const update = productDetail.filter((x) => {
            return x.category === product
        })
        setProduct(update)
    }

    const AllProduct = () => {
        setProduct(productDetail)
    }
    return (
        <>
        {close ?  
        <div className='w-[100%] h-[120%] px-[40px] py-[30px]  z-10 mt-10  fixed bg-gray-100 mt-[-20%]'>
            <div className='w-[1200px] h-[600px] mt-[7%] ml-[8%] px-[40px] py-[30px] bg-white rounded shadow-2xl'>
                <button className='ml-[100%] bg-none outline-none border-none text-2xl cursor-pointer' onClick={() => setClose(false)}>
                    <IoMdCloseCircleOutline />
                </button>
                {detail.map((curElm) => {
                    return (
                        <div key={curElm.id} className='max-w-[100%] flex px-[40px] py-[30px] mt-5'>
                            <div className='w-[400px] h-[350px]  px-[30px] py-[20px] bg-[#f1f1f1]'>
                                <img src={curElm.image} alt={curElm.title} className='w-[250px] h-[250px]'/>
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



            <div className='w-[100%] px-[30px] py-[40px]'>
                <h2 className='text-4xl font-medium text-black uppercase tracking-normal'># Products</h2>
                <p className='text-[#9a9a9a] mt-2 text-xl'>Home . Products</p>
                <div className=''>
                    <div className='flex max-w-[100%] justify-between'>
                        <div className=' px-[20px] sm:px-[40px] sm:py-[30px]'>
                            <div>
                                <h3 className='text-2xl text-black uppercase font-bold'>Categories</h3>
                                <ul className='mt-4'>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl'
                                        onClick={() => AllProduct()}>All Products</li>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl' onClick={() => filterProduct('men')}>men</li>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl' onClick={() => filterProduct('women')} >women</li>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl' onClick={() => filterProduct('kid/boy')}>kid/boy</li>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl' onClick={() => filterProduct('kid/girl')}>kid/girl</li>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl' onClick={() => filterProduct('Headphone')}>Headphone</li>
                                    <li className='list-none mt-5 text-[#010f1c] cursor-pointer text-xl' onClick={() => filterProduct('Tablet')}>Tablet</li>
                                </ul>
                            </div>
                        </div>

                        <div className='mr-[0%]'>
                            <div className='flex justify-between flex-wrap'>
                                {product.map((curElm) => {
                                    return (
                                        <>
                                            <div>
                                                <div className=''>
                                                    <div key={curElm.id}
                                                        className='w-[250px]  
                                                       h-[450px] px-[20px] py-[10px] mr-4 mb-4  rounded overflow-hidden group relative shadow-lg hover:shadow-2xl hover:border-0'>
                                                        <img src={curElm.image} alt={curElm.title}
                                                        className='w-[200px]' />
                                                        <div className='right-0 top-0 z-10 flex flex-col list-none absolute hidden
                                                         px-[10px] py-[10px] group-hover:inline-block transition-all duration-200 text-2xl shadow-lg'>
                                                            <li className='text-2xl  bg-white text-black' onClick={() => addToCart(curElm)}>
                                                                <IoCartOutline />
                                                            </li>
                                                            <li className='text-2xl  bg-white text-black' onClick={() => view(curElm)}>
                                                                <IoEyeOutline />
                                                            </li>
                                                            <li className='text-2xl  bg-white text-black'>
                                                                <IoIosHeartEmpty />
                                                            </li>
                                                        </div>
                                                        <div className='mt-4'>
                                                            <p>{curElm.category}</p>
                                                            <h3 className='text-2xl text-[#010f1c] mt-2 transition-all duration-500'>
                                                                {curElm.title.substring(0, 25)}
                                                            </h3>
                                                            <h4 className='text-xl mt-2 text-blue-800 tracking-normal font-bold'>${curElm.price}</h4>
                                                        </div>
                                                    </div>

                                                </div>
                                            </div>
                                        </>
                                    )
                                })}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
