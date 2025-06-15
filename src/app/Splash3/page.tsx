import React from 'react'
import Image from 'next/image'
import Logo from '../OnboardingScreen/Group 1.png'
import dir from '../OnboardingScreen/Vector.png'
import pin from '../OnboardingScreen/Group.png'
import pic from '../OnboardingScreen/mdi_camera.png'
import AppButton from '@/components/ui/Button/page'

const SplashScreen3 = () => {
  return (
    <div className='p-3 pb-4 w-full'>
        <div className='p-1 relative flex justify-center'>
  <Image src={Logo} alt='alte' className='relative top-5' /> {/* Moves down 32px */}
</div>  
<div className="text-center p-5">
    <h1 className="text-2xl font-bold mb-2 text-[#000000]">Enable Permission</h1>
    <p className="text-gray-600">Allow access to improve functionality and experience</p>
  </div>
<div className='flex justify-center'>
   <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md max-w-md align-center justify-center">
      {/* Icon */}
      <div className="text-green-500">
        <Image src={pin} alt='loc' className="w-6 h-6" />
      </div>

      {/* Text content */}
      <div>
        <h3 className="text-lg font-semibold text-[#212121]">Location</h3>
        <p className="text-sm text-gray-600">
          Trashnody uses your location to tag illegal dump sites accurately on the map.
          <br />
          Connect you with the nearest waste collectors and show recycling spots in your area.
        </p>
      </div>
    </div>
</div>
<br></br>
<div className='flex justify-center'>
   <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md max-w-md align-center justify-center">
      {/* Icon */}
      <div className="text-green-500">
        <Image src={pic} alt='loc' className="w-20 h-6" />
      </div>

      {/* Text content */}
      <div>
        <h3 className="text-lg font-semibold text-[#212121]">Camera</h3>
        <p className="text-sm text-gray-600">
          Trashnodey uses your camera to document dump sites as proof for authorities, Upload items for the recycling marketplace and Blur faces/license plates if needed
        </p>
      </div>
    </div>
</div>
<br></br>
 <div className="flex justify-center p-8 pb-20">
  <AppButton className="px-6 py-2">Enable Permissions</AppButton>
</div>

  <div className='fixed bottom-0 left-0 right-0 flex justify-between items-center p-4'>
    <div>
      <p className="text-gray-700">Skip</p>
    </div>
    <div>
      <div className='bg-[#00A884] p-2 rounded-full'>
        <Image src={dir} alt='arrow' width={24} height={24} />
      </div>
    </div>
  </div>
<br></br>
 
    </div>
  )
}

export default SplashScreen3