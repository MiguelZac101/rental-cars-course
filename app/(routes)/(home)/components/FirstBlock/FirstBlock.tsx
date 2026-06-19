import { Reveal } from '@/components/Shared/Reveal/Reveal'
import Image from 'next/image'
import React from 'react'

export default function FirstBlock() {
    return (
        <div className='grid lg:grid-cols-2 lg:px-0 lg:py-24 items-center max-w-7xl mx-auto'>
            <Reveal className='p-6 lg:pl-20' position='bottom'>
                <h1 className='text-6xl md:text-7xl lg:text-8xl font-bold'>
                    Premium
                    <span className='block'>Rental Car</span>
                    in Spain
                </h1>
                <p className='text-lg mt-2 lg:mt-5 lg:text-xl max-w-sm'>
                    Dont deny yourself of driving the best preimum cars from around the world here and now
                </p>
            </Reveal>
            <Reveal className='flex justify-end' position='right'>
                <Image
                    src="/images/car.png"
                    alt='Rent cras'
                    width={700}
                    height={420}
                    priority
                />
            </Reveal>
            
        </div>
    )
}
