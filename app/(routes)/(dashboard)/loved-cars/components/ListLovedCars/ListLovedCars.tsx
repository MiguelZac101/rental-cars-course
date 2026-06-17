"use client"
import { useLovedCars } from "@/hooks/use-loved-cars"
import { Car } from "@prisma/client"
import { Heart } from "lucide-react"
import CarCard from '@/components/Shared/CarCard/CarCard'

export default function ListLovedCars() {
    const { lovedItems, removeLovedItem } = useLovedCars()

    if (lovedItems.length === 0) {
        return <h2>Aún no dispones de coches que te gustan.</h2>
    }

    return (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {lovedItems.map((car: Car) => (
                <CarCard
                    key={car.id}
                    car={car}
                    heartAction={
                        <Heart
                            className="mt-2 cursor-pointer fill-blue-600"
                            onClick={() => removeLovedItem(car.id)}
                        />
                    }
                />
            ))}
        </div>
    )
}