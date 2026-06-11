import { Car } from "@prisma/client"
import { Dispatch, SetStateAction } from "react"

export type FormEditCarProps = {
    setOpen : Dispatch<SetStateAction<boolean>>,
    car: Car
}