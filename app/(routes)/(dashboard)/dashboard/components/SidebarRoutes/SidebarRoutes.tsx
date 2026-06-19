"use client";

import { Separator } from "@/components/ui/separator";
import { useAuth } from "@clerk/nextjs";

import { sidebarRoutesData, sidebarAdminRoutesData } from "./SidebarRoutes.data";
import SidebarItem from "./SidebarItem/SidebarItem";
import { isAdministrator } from "@/lib/utils";



export default function SidebarRoutes() {
    const { userId } = useAuth();

    return (
        <div className="flex flex-col justify-between h-full">
            <div>
                <div className="p-2 md:p-6">
                    <p className="mb-2">
                        GENERAL
                    </p>
                    {sidebarRoutesData.map((item) => (
                        <SidebarItem key={item.label} item={item} />
                    ))}
                    <Separator className="my-6" />

                    {isAdministrator(userId) && (
                        <>

                            <p className="mb-2">
                                ADMIN
                            </p>
                            {sidebarAdminRoutesData.map((item) => (
                                <SidebarItem key={item.label} item={item} />
                            ))}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}