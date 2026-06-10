"use client";

import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { FormAddCar } from "../FormAddCar/FormAddCar";


    export function ButtonAddCar() {
        const [open, setOpen] = useState(false);
        return (
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="ml-2" />
                        Add Car
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Car</DialogTitle>
                        <DialogDescription>
                            
                        </DialogDescription>
                    </DialogHeader>   

                    <FormAddCar setOpen={setOpen} />

                </DialogContent>
            </Dialog>
        );
    }