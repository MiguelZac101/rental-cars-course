import Image from "next/image";
import Link from "next/link";

export default function LogoDashboard() {
    return ( 
        <Link 
            href="/" 
            className="flex items-center justify-center h-20 gap-2 border-b cursor-pointer min-h-20"
        >
            <div className="flex items-center gap-2">
                <Image src="/logo.svg" alt="Logo" width={30} height={30} priority className="w-auto" />
                <h1 className="text-xl font-bold">Rental Cars</h1>
            </div>
            
        </Link>
    );
}