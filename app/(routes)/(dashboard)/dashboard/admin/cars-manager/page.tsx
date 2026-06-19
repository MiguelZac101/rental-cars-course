import { auth } from "@clerk/nextjs/server";
import { ButtonAddCar } from "./components/ButtonAddCar";
import { ListCars } from "./components/ListCars";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { isAdministrator } from "@/lib/utils";

export default async function CarsManagerPage() {
    const { userId } = await auth();

    if(!userId || !isAdministrator(userId) ){
        return redirect("/");
    }

    const cars = await db.car.findMany({
        where: {
            userId,
        },
        orderBy: {
            createdAt: "desc"
        }        
    })

    return (
        <div>
            <div className="flex justify-between">
                <h2 className="text-2xl font-bold">
                    Cars Manager
                </h2>
                <ButtonAddCar />
            </div>
            <ListCars cars={cars}/>
        </div>
    );
}