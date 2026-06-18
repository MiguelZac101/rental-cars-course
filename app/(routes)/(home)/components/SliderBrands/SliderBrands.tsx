
"use client"

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

import { dataBrands } from "./SliderBrands.data"
import { Reveal } from "@/components/Shared/Reveal"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"

export default function SliderBrands() {
    return (
        <Reveal
            position="bottom"
            className="flex gap-x-20 justify-center lg:pb-20 mt-5 mb-10"
        >
            <Carousel
                className="w-full max-w-6xl mx-auto"
                plugins={[
                    Autoplay({
                        delay: 2500,
                    }),
                ]}
            >
                <CarouselContent>
                    {dataBrands.map(({url}) => (
                        <CarouselItem 
                            key={url}
                            className="basis-full md:basis-2/4 lg:basis-1/3 flex flex-col items-center"
                        >
                            <Image
                                src={`/images/brands/${url}`}
                                alt="Brand"
                                width={200}
                                height={200}
                                className="object-contain"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </Reveal>

    )
}
