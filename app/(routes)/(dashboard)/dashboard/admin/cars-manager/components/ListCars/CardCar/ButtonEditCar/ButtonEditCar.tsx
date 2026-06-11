"use client"

import { ButtonEditCardProps } from './ButtonEditCar.type'

import { Button } from '@/components/ui/button'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import { Pencil } from "lucide-react";
import { useState } from "react"
import { FormEditCar } from '../FormEditCar/FormEditCar';

export default function ButtonEditCar(props: ButtonEditCardProps) {

    const { carData } = props
    const [openDialog, setOpenDialog] = useState(false)

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog} >
            <DialogTrigger asChild>
                <Button variant="outline">                    
                    Edit
                    <Pencil className="w-4 h-4 ml-2" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Car</DialogTitle>
                    <DialogDescription>
                        
                    </DialogDescription>
                </DialogHeader>
                
                <FormEditCar car={carData} setOpen={setOpenDialog}/>

            </DialogContent>
        </Dialog>
    )
}

