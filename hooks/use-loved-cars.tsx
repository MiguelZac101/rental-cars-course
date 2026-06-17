import { create } from "zustand";
import { persist, createJSONStorage } from 'zustand/middleware'
import { toast } from "sonner";
import { Car } from "@prisma/client";

interface UseLovedCarsType {
    lovedItems: Car[],
    addLoveItem: (data: Car) => void,
    removeLovedItem: (id: string) => void
}

export const useLovedCars = create(
    persist<UseLovedCarsType>(
        (set, get) => ({
            lovedItems: [],
            addLoveItem: (data: Car) => {
                const currentLovedItems = get().lovedItems;
                const existingItem = currentLovedItems.find((item) => item.id === data.id);

                if (existingItem) {
                    return toast("El coche ya existe en la lista")
                }

                set({
                    lovedItems: [...get().lovedItems, data]
                })

                toast("Coche añadido a la lista.")
            },
            removeLovedItem: (id: string) => {
                set({
                    lovedItems: [...get().lovedItems.filter((item) => item.id !== id)]
                })
                toast("El coche se ha eliminado")
            }
        }),
        {
            name: "loved-products-storage",
            storage: createJSONStorage(() => localStorage)
        }
    )
)