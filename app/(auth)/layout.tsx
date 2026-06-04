import Image from "next/image"

export default function AuthLayout({
    children,
}: Readonly<{   children: React.ReactNode }>) { 
    return (
        <div className="grid lg:grid-cols-2 items-center justify-center min-h-screen">
            <div className="flex items-center justify-center">
                {children}
            </div>
            <div className="hidden lg:flex lg:bg-blue-400 items-center justify-center lg:flex-col gap-4 h-full">
                <Image src="/logo.svg" alt="Logo" width="150" height="200" />
                <h1 className="text-2xl font-bold">Rental Cars</h1>
            </div>            
        </div>
    )
}