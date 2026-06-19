import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).replace(/\//g, "-");
}

/**
 * Verificar que es administrador
 * @param userId ID user
 * @returns boolean 
 */
export const isAdministrator = (userId:string | null | undefined) => {
    return userId === process.env.NEXT_PUBLIC_ADMINISTRATOR;    
}