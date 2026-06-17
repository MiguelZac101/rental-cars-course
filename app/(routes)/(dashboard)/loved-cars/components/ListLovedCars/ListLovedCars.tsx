"use client"

import ModalAddReservation from "@/components/Shared/ModalAddReservation/ModalAddReservation"
import { useLovedCars } from "@/hooks/use-loved-cars"
import { Car } from "@prisma/client"
import { Fuel, Gauge, Gem, Heart, User, Wrench } from "lucide-react"
import Image from "next/image"


export default function ListLovedCars() {

    const { lovedItems, removeLovedItem } = useLovedCars()

    return (
        <>
            {
                lovedItems.length === 0 ? (
                    <h2>Aún no dispones de coches que te gustan.</h2>
                ) : (
                    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                        {
                            lovedItems.map((car: Car) => {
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
                                            <p className='flex items-center'>
                                                <Gauge className='h-4 w-4 mr-2' strokeWidth={1} />
                                                {cv}
                                            </p>

                                            <div className='flex items-center justify-center gap-x-3'>
                                                <div className='flex-1'>
                                                    <ModalAddReservation car={car} />
                                                </div>
                                                <Heart
                                                    className="mt-2 cursor-pointer fill-blue-600"
                                                    onClick={ () => removeLovedItem(car.id) }                                                        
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
        </>
    )
}
