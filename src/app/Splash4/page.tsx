import React from 'react'
import man from '../OnboardingScreen/Cleaner.jpg'
import Image from 'next/image'
import dir from '../OnboardingScreen/Vector.png'
import Link from 'next/link'

const SplashScreen4 = () => {
  return (
   <div className="min-h-screen flex flex-col items-center bg-gray-100">
  {/* Header image */}
  <Image
    src={man}
    alt="Header"
    className="w-full max-w-md object-cover rounded-b-2xl"
  />

  {/* Language Card */}
  <div className="bg-white shadow-md rounded-xl p-6 mt-6 w-[100%] max-w-lg text-center">
    <h2 className="font-semibold text-lg mb-4 text-[#444444]">Your Language Preference</h2>
    <div className="flex justify-around">
      <label className="flex items-center gap-2 text-[#444444] ">
        <input type="radio" name="lang" className='text-green-500'/>
        English
      </label>
      <label className="flex items-center gap-2 text-[#444444]">
        <input type="radio" name="lang" />
        French
      </label>
    </div>
  </div>
<br></br>
<br></br>
<div className='fixed bottom-0 left-0 right-0 flex justify-between items-center p-4'>
    <div>
      <p className="text-gray-700">Skip</p>
    </div>
    <Link href='/Splash3'>
    <div>
      <div className='bg-[#00A884] p-2 rounded-full'>
        <Image src={dir} alt='arrow' width={24} height={24} />
      </div>
    </div>
    </Link>
  </div>

</div>
  )
}

export default SplashScreen4