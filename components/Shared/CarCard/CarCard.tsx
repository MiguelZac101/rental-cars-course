// components/Shared/CarCard/CarCard.tsx
"use client"

import ModalAddReservation from "@/components/Shared/ModalAddReservation/ModalAddReservation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@clerk/nextjs"
import { Car } from "@prisma/client"
import { Fuel, Gauge, Gem, User, Wrench } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ReactNode } from "react"

type CarCardProps = {
    car: Car
    heartAction?: ReactNode
}

export default function CarCard({ car, heartAction }: CarCardProps) {

    const { userId } = useAuth()

    const {
        priceDay,
        photo,
        cv,
        engine,
        people,
        name,
        transmission,
        type
    } = car;

    return (
        <div className='p-1 rounded-lg shadow-md hover:shadow-lg'>
            <div className="relative h-52 w-full">
                <Image
                    src={photo}
                    alt={name}
                    fill
                    className="rounded-lg object-cover"
                />
            </div>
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

                {
                    userId ? (
                        <div className='flex items-center justify-center gap-x-3'>
                            <div className='flex-1'>
                                <ModalAddReservation car={car} />
                            </div>
                            {heartAction}
                        </div>
                    ) : (
                        <div className="w-full mt-4 text-center">
                            <Link href="/sign-in">
                                <Button variant="outline" className="w-full p-5">
                                    Inicia sesión para reservar
                                </Button>
                            </Link>
                        </div>
                    )
                }

            </div>
        </div>
    )
}