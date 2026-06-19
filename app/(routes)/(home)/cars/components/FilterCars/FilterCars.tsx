import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { FilterCarsProps } from "./FilterCars.type";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";

export default function FilterCars(props: FilterCarsProps) {

    const { clearFilters, setFilters, filters } = props

    const handleFilter = (filter: string, value: string) => {
        setFilters(filter, value)
    }

    return (
        <div className="mt-5 mb-8 flex flex-col gap-4 lg:flex-row">
            <Select onValueChange={(value) => handleFilter("type",value)} value={filters.type}>
                <SelectTrigger className="w-full lg:w-45 p-5">
                    <SelectValue placeholder="Tipo de vehiculo" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Tipo de vehiculo</SelectLabel>
                        <SelectItem value="sedan">Sedán</SelectItem>
                        <SelectItem value="suv">Suv</SelectItem>
                        <SelectItem value="coupe">Coupé</SelectItem>
                        <SelectItem value="familiar">Familiar</SelectItem>
                        <SelectItem value="luxe">De luxe</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select onValueChange={(value) => handleFilter("transmission",value)} value={filters.transmission}>
                <SelectTrigger className="w-full lg:w-50 p-5">
                    <SelectValue placeholder="Cambio de marchas" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Cambio de marchas</SelectLabel>
                        <SelectItem value="manual">Manual</SelectItem>
                        <SelectItem value="automatico">Automatico</SelectItem>                        
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select onValueChange={(value) => handleFilter("emgine",value)} value={filters.engine}>
                <SelectTrigger className="w-full lg:w-45 p-5">
                    <SelectValue placeholder="Tipo de motor" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Tipo de motor</SelectLabel>
                        <SelectItem value="gasoil">Gasoil</SelectItem>
                        <SelectItem value="diesel">Diesel</SelectItem>
                        <SelectItem value="electric">Eléctrico</SelectItem>
                        <SelectItem value="hybrid">Híbrido</SelectItem>                        
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select onValueChange={(value) => handleFilter("people",value)} value={filters.people}>
                <SelectTrigger className="w-full lg:w-45 p-5">
                    <SelectValue placeholder="Personas" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Personas</SelectLabel>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="7">7</SelectItem>                        
                    </SelectGroup>
                </SelectContent>
            </Select>

            <Button onClick={clearFilters} className="w-full lg:w-45 p-5">
                Remove filters <Trash className="w-4 h-4 ml-2"/>
            </Button>

        </div>
    )
}
