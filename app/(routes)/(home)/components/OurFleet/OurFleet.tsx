import { Button } from "@/components/ui/button"
import { MoveRight } from "lucide-react"
import {
    categoryOurFleet,
    dataFirstBlockOurFleet,
    dataSecondBlockOurFleet
} from "./OurFleet.data"

import Image from "next/image"
import { cn } from "@/lib/utils" 
import Link from "next/link" 

export default function OurFleet() {
    return (
        <div className="max-w-6xl mx-auto text-center py-12 lg:py-40 p-6">
            <h3 className="text-2xl lg:text-6xl font-bold">Our Vehicle Feet</h3>
            <p className="text-lg mt-2 lg:mt-5 lg:text-xl text-center w-full mx-auto max-w-2xl mb-5 lg:mb-10">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem eligendi culpa reiciendis accusamus sapiente voluptates mollitia asperiores aspernatur est. Molestias illum soluta cupiditate sunt maiores, ut inventore alias repudiandae reprehenderit.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 items-center justify-center mb-5 max-w-2xl mx-auto">
                {
                    categoryOurFleet.map(({name,active}) => (
                        <div key={name} className={cn(
                            "rounded-xl py-2 px-3",
                            active? "bg-black text-white":"bg-slate-100"
                        )}>
                            {name}    
                        </div>
                    ))
                }
            </div>
            <div className="mb-10">
                <div className="grid grid-cols-3 gap-x-6 mb-6">
                    {
                        dataFirstBlockOurFleet.map(({url}) => (
                            <div key={url}>
                                <Image
                                    src={`/images/cars/${url}`}
                                    alt="Car"
                                    width={400}
                                    height={300} 
                                    className="rounded-xl aspect-5/3"
                                />
                            </div>
                        ))
                    }
                </div>
                <div className="grid grid-cols-4 gap-x-6 max-w-5xl mx-auto">
                    {
                        dataSecondBlockOurFleet.map(({url}) => (
                            <div key={url}>
                                <Image
                                    src={`/images/cars/${url}`}
                                    alt="Car"
                                    width={400}
                                    height={300}
                                    className="rounded-xl aspect-3/2"
                                />
                            </div>
                        ))
                    }
                </div>
                <Link href="/cars" title="Show all models">
                    <Button className="rounded-xl p-6 text-lg mt-5" variant="outline">
                        Show all models
                        <MoveRight className="ml-2" />
                    </Button>
                </Link>
            </div>
        </div>
    )
}
