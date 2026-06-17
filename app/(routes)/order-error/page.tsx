import Navbar from '@/components/Shared/Navbar/Navbar'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

export default function pageOrderError() {
    return (
        <div>
            <Navbar/>
            <div className='p-6 mx-auto max-w-7xl'>
                <div className='flex felx-col items-center justify-center gap-4 text-center'>
                    <h1 className='text-2xl'>
                        ¡OPS! Ha ocurrido un error. vuelva a intentarlo más tarde.
                    </h1>
                    <Link href='/'>
                        <Button>Volver a ver a los Productos</Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
