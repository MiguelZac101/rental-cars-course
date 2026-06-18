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

export const sidebarAdminRoutesData = [
    {
        icon: Car,  
        label: "Manage your cars",
        href: "/dashboard/admin/cars-manager",
    },
    {
        icon: Calendar,  
        label: "All Reserves",
        href: "/dashboard/admin/reserves-admin",
    },    
]