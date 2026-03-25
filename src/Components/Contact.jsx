import React from 'react'

export const Contact = () => {
  return (
    <div className=''>
    <div className='sm:w-[80%] md:w-[100%] bg-[#f6f6f6] px-[40px] py-[30px]'>
      <div className='px-[20px] py-[10px]'>
        <h2 className='text-2xl text-blue-800 font-medium uppercase'>Contact Us</h2>
        <div className='bg-white mt-5 px-[30px] py-[20px] rounded shadow-lg'>
          <form className='flex flex-col'>
            <input type='' value='' name='name' placeholder='Enter your full name' required autoComplete='off' className='sm:w-[200px] md:w-[350px] mt-4
             px-[20px] py-[10px] outline-none sm:ml-[20%]  md:ml-[35%] bg-none border-b-2 '/>
               <input type='' value='' email='Email' placeholder='Enter your email' required autoComplete='off' className='md:w-[350px] mt-4 px-[20px]
             py-[10px] outline-none  md:ml-[35%] bg-none border-b-2 sm:w-[200px] sm:ml-[20%]'/>
                 <input type='' value='Subject' email='email' placeholder='Enter your email' required autoComplete='off' className='md:w-[350px] mt-4 px-[20px] py-[10px] outline-none  md:ml-[35%] bg-none border-b-2
                  sm:w-[200px] sm:ml-[20%]'/>
                 <textarea name='Message' value='' placeholder='Your Message' required autoComplete='off' className='md:max-w-[350px]  mt-4 
                 px-[30px] py-[10px] outline-none  md:ml-[35%] bg-none border-b-2
                  sm:w-[200px] sm:ml-[20%]'/>
                 <button className='mt-5 w-[100px] px-0 py-[10px] outline-none
                  sm:ml-[20%] md:ml-[35%] bg-none bg-black text-white border-none hover:bg-blue-800 cursor-pointer' type='submit'>Send</button>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}
