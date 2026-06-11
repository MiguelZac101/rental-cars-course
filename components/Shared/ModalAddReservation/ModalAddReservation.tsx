import React from 'react'
import { ModalAddReservationProps } from './ModalAddReservation.type'

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button'
import { Car } from '@prisma/client'

export default function ModalAddReservation(props: ModalAddReservationProps) {

    const { car } = props
    const onReserveCar = async (car:Car, dataSelected:any) => {};

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline" className='w-full mt-3'>
                    Reservar vehiculo
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Selecciona las fechas en las que quieres alquilar el coche</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account
                        from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onReserveCar(car,"")}>
                        Reservar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
