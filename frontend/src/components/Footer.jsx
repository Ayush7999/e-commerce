import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        <div>
            <img src={assets.logo} className='md-5 w-32' alt=""/>
            <p className='w-full md:w-2/3 text-gray-600'>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
        </div>
         <div>
          <p className='text-xl font-medium md-5'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
            </ul>
         </div>
         <div>
          <p className='text-xl font-medium md-5'>GET IN TOUCH</p>
           <ul className='flex flex-col gap-1 text-gray-600'>
           <li>7999779142</li>
           <li>ayushmishra11062003@gmail.com</li>
           </ul>
         </div>

      </div>
      <div>
        <hr/>
        <p className='py-5 text-sm text-center'>Privacy policy, Terms and conditions, Refund Policy, Cancellation Policy, Developed and designed by Ayush</p>
      </div>
    </div>
  )
}

export default Footer
