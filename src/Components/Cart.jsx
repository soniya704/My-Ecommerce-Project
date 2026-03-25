import React from 'react'
import { Link } from 'react-router';
import { IoCloseOutline } from "react-icons/io5";

export const Cart = ({ cart, setCart,  }) => {

 const inqty = (product) => {
    const existItem = cart.find((x) => {
      return x.id === product.id
    })
    setCart(cart.map((curElm) => {
      return curElm.id === product.id ? { ...existItem, qty: existItem.qty + 1 } : curElm

    }))
  }

  const deqty = (product) => {
    const existItem = cart.find((x) => {
      return x.id === product.id
    })
    setCart(cart.map((curElm) => {
      return curElm.id === product.id ? { ...existItem, qty: existItem.qty - 1 } : curElm

    }))
  }

  const removeCartItem = (product) => {
    const existItem= cart.find((x) => {
      return x.id === product.id
    })
    if (existItem.qty > 0) {
      setCart(cart.filter((x) => {
        return x.id !== product.id
      }))
    }
  }

  const totalPrice = cart.reduce((price, item) =>
    price + item.qty * item.price, 0)
  
  return (
    <>
      <div className='w-[100%] bg-[#f1f1f1] px-[40px] py-[40px] border-b-[#9a9a9a]'>
        {cart.length === 0 &&
          <div className='mt-10 ml-[40%]'>
            <h2 className='text-2xl font-medium text-[#010f1c] mb-5 uppercase ml-2'>Cart is Empty</h2>
            <Link to='/product' className='ml-[35px] bg-[#010f1c] text-white px-[20px] py-[10px] rounded'> Shop Now </Link>
          </div>} 

        <div className=' max-w-[100%] sm:px-[20px] md:px-[30px] py-[20px]'>
          {cart.map((curElm) => {
            return (
            <div key={curElm.id} className=' grid sm:grid-cols-1 md:grid-cols-2 bg-white sm:px-[20px] md:px-[30px] md:py-[20px] mt-4 mb-4'>
              <div className='bg-[#f1f1f1]  px-[10px] py-[10px]  md:px-[20px]
               md:py-[20px] '>
                <img src={curElm.image} alt={curElm.title} className='w-[250px] 
                h-[250px]'/>
              </div>
              <div className='ml-20 flex px-[30px] py-[20px] mt-5'>
                <div>
                  <h4 className='text-xl text-[#9a9a9a] font-medium tracking-normal uppercase'>{curElm.category}</h4>
                  <h3 className='text-2xl  md:px-[30px] font-bold text-[#010f1c] mt-5'>{curElm.title}</h3>
                  <p className='text-[#010f1c] mt-4 tracking-normal'>Price: ${curElm.price}</p>
                  <div className='flex mt-4'>
                    <button className='text-2xl outline-none px-[10px] py-[10px] bg-none text-blue-800 border-none cursor-pointer' onClick={() => inqty(curElm)}>+</button>
                    <input type='text' value={curElm.qty} className='w-[40px] outline-none text-[#010f1c] text-2xl bg-none ml-5 border-none cursor-pointer'/>
                    <button className='text-5xl outline-none px-[10px] py-[10px] bg-none text-blue-800 border-none cursor-pointer' onClick={() => deqty(curElm)}>-</button>
                  </div>
                  <h4 className='text-black text-xl mt-4'>Sub Total: ${curElm.price * curElm.qty}</h4>
                </div>

                <div className='mt-[25px] sm:ml-0 ml-[10px] md:ml-1 lg:ml-[40px]'>
                  <button className='text-[#db0045] outline-none text-2xl bg-none border-none cursor-pointer' onClick={() => removeCartItem(curElm)}><IoCloseOutline /></button>
                </div>
              </div>

            </div>
            )

          })}
        </div>
        {cart.length > 0 &&
          <>
            <h2 className='mt-5 ml-[48%] tracking-tight uppercase text-2xl'>Total: ${totalPrice}</h2>
            <button className='mt-8  ml-[48%] px-[30px] py-[20px] bg-blue-800 text-white outline-none border-none cursor-pointer rounded'>Checkout</button>
          </>} 
      </div>
    </>
  )
}
