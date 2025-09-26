
import React from 'react'

const NewsletterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted');
  }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
      <p className='text-gray-400 mt-3'>
        Lorem ipsum is simply dummy text of the printing and typesetting industry.
      </p>
      <div className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
        <input 
          className='w-full sm:flex-1 outline-none' 
          type='email' 
          placeholder='Enter your email'
        />
        <button 
          onClick={onSubmitHandler} 
          className='bg-black text-white text-xs px-10 py-4 hover:bg-gray-800 transition-colors'
        >
          SUBSCRIBE
        </button>
      </div>
    </div>
  )
}

export default NewsletterBox
