

import { SidebarItemProps } from "./SidebarItem.types";
import { cn } from "@/lib/utils";
import { usePathname } from "next/dist/client/components/navigation";
import Link from "next/link";

export default function SidebarItem(props : SidebarItemProps) {

    const {item} = props;
    const {href, icon: Icon, label} = item;

    const pathname = usePathname();
    const activePath = pathname === href;

    return (
        <Link 
            href={href} 
            className={
                cn(`flex gap-x-2 mt-2 text-sm items-center
                    hover:bg-slate-300/20 p-2 rounded-lg cursor-pointer`, {
                        "bg-slate-300/20": activePath
                    })
            }
        >
            <Icon className="w-5 h-5" strokeWidth={1} />
            {label}
        </Link>
    );
}