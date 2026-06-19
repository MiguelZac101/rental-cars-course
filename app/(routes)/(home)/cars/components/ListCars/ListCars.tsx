"use client"

import { ListCarsProps } from "./ListCars.type"
import { useLovedCars } from "@/hooks/use-loved-cars"
import CarCard from "@/components/Shared/CarCard/CarCard"
import { Car } from "@prisma/client"
import { Heart } from "lucide-react"
import SkeletonCars from "@/components/Shared/SkeletonCars/SkeletonCars"

export default function ListCars(props: ListCarsProps) {

    const { cars } = props    
    const { addLoveItem, lovedItems, removeLovedItem } = useLovedCars()

    if (!cars) {
        return <SkeletonCars/>
    }    

    return (
        <>
            {cars.length === 0 && (
                <p>
                    No se han encontrado vehiculos con estos filtros
                </p>
            )}
            <div className="grid md:grid-cols-2 gap-6 lg:grid-cols-4">
                {cars.map((car: Car) => {
                    const likedCar = lovedItems.some((item) => item.id === car.id)
                    return (
                        <CarCard key={car.name} car={car} heartAction={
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
                })}
            </div>
        </>
    )
}
