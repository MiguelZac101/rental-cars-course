import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function PATCH(
    req: Request,
    { params } : { params: Promise<{ carId: string }> }
) {
    try {
        const { userId } = await auth()

        if(!userId) {
            return new NextResponse("Unaithorized", { status: 401});
        }

        const { carId } = await params
        const values = await req.json();        

        // get car
        const carOwner = await db.car.findUnique({
            where: { id: carId }
        })

        //validate owner user
        if (!carOwner || carOwner.userId !== userId) {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        const car = await db.car.update({
            where : {
                id: carId                
            },
            data: {
                ...values
            },
        });

        return NextResponse.json(car)

    } catch (error) {
        console.log("[CAR FORM ID]", error);
        return new NextResponse("Internal Error", { status: 500})
    }
}

export async function DELETE(
    req: Request,
    { params } : { params: Promise<{ carId: string }> }
) {
    try {
        const { userId } = await auth()

        if(!userId) {
            return new NextResponse("Unaithorized", { status: 401});
        }

        const { carId } = await params               

        // get car
        const carOwner = await db.car.findUnique({
            where: { id: carId }
        })

        //validate owner user
        if (!carOwner || carOwner.userId !== userId) {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        const deletedCar = await db.car.delete({
            where : {
                id: carId                
            }
        });

        return NextResponse.json(deletedCar)

    } catch (error) {
        console.log("[DELETE CAR ID]", error);
        return new NextResponse("Internal Error", { status: 500})
    }
}