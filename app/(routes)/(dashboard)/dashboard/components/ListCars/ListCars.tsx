"use client"

import { listCarsProps } from './ListCars.type'
import { Car } from '@prisma/client'
import { Heart } from 'lucide-react'
import { useLovedCars } from '@/hooks/use-loved-cars'
import CarCard from '@/components/Shared/CarCard/CarCard'

export default function ListCars(props:listCarsProps) {

    const { cars } = props
    const { addLoveItem, lovedItems, removeLovedItem } = useLovedCars()
    

    return (
        <div className='grid grid-cols-2 gap-6 lg:grid-cols-4'>
            {
                cars.map((car:Car) => {                    

                    const likedCar = lovedItems.some((item) => item.id === car.id)

                    return (
                    <CarCard
                        key={car.id}
                        car={car}
                        heartAction={
                            <Heart
                                className={`mt-2 cursor-pointer ${likedCar && "fill-blue-600"}`}
                                onClick={
                                    likedCar
                                        ? () => removeLovedItem(car.id)
                                        : () => addLoveItem(car)
                                }
                            />
                        }
                    />
                )
                })
            }
        </div>
    )
}
