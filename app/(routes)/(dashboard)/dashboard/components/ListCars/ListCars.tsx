"use client"

import React from 'react'

import { listCarsProps } from './ListCars.type'
import { Car } from '@prisma/client'
import Image from 'next/image'
import { Fuel, Gem, Heart, User, Wrench } from 'lucide-react'
import ModalAddReservation from '@/components/Shared/ModalAddReservation/ModalAddReservation'

export default function ListCars(props:listCarsProps) {

    const { cars } = props

    return (
        <div className='grid grid-cols-2 gap-6 lg:grid-cols-4'>
            {
                cars.map((car:Car) => {
                    const { 
                        priceDay, 
                        photo, 
                        cv, 
                        engine, 
                        id, 
                        people,
                        name,
                        transmission,
                        type
                    } = car;

                    return (
                        <div
                            key={id}
                            className='p-1 rounded-lg shadow-md hover:shadow-lg'
                        >
                            <Image 
                                src={photo} 
                                alt={name}
                                width={400}
                                height={600}
                                className='rounded-lg'
                            />
                            <div className='p-3'>
                                <div className='felx felx-col mb-3 gap-x-4'>
                                    <p className='text-xl min-h-16 lg:min-h-fit'>
                                        {name}
                                    </p>
                                    <p>{priceDay}$ /día</p>
                                </div>
                                <p className='flex items-center'>
                                    <Gem className='h-4 w-4 mr-2' strokeWidth={1} />
                                    {type}
                                </p>
                                <p className='flex items-center'>
                                    <Wrench className='h-4 w-4 mr-2' strokeWidth={1} />
                                    {transmission}
                                </p>
                                <p className='flex items-center'>
                                    <User className='h-4 w-4 mr-2' strokeWidth={1} />
                                    {people}
                                </p>
                                <p className='flex items-center'>
                                    <Fuel className='h-4 w-4 mr-2' strokeWidth={1} />
                                    {engine}
                                </p>

                                <div className='flex items-center justify-center gap-x-3'>                                    
                                    <ModalAddReservation car={car} />
                                    <Heart
                                        className='mt-2 cursor-pointer bg-amber-300'
                                        onClick={()=> console.log("HEART")}
                                    />
                                </div>

                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}
