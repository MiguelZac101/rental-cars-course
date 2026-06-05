import { Calendar,  Car, Heart}  from "lucide-react";

export const sidebarRoutesData = [
    {
        icon: Car,  
        label: "Cars",
        href: "/dashboard",
    },
    {
        icon: Calendar,  
        label: "Cars Reserves",
        href: "/reserves",
    },
    {
        icon: Heart,  
        label: "Loved Cars",
        href: "/loved-cars",
    },
]