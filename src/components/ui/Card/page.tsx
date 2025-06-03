import React from 'react'
import Image from 'next/image'

const Card = () => {
  return (
    <div className='flex flex-col' style={{width: 200}}>
       
       <Image src="/bg.jpg" alt='Item for sale' width={500} height={500} className='rounded-t-3xl'></Image>
        <div className='flex items-top justify-between'>
           <div>
             <p>Item Name</p>
             <p>Category</p>
             <p>Price</p>
           </div>
           <div className=''>
              <p>availability</p>
           </div>
        </div>
    </div>
  )
}

export default Card