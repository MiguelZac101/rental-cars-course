"use client"

import { useMemo, useState } from 'react'
import { FiltersAndListCarsProps } from './FiltersAndListCars.type'
import ListCars from '../ListCars/ListCars'
import FilterCars from '../FilterCars/FilterCars';

export default function FiltersAndListCars(props: FiltersAndListCarsProps) {
    const { cars } = props
    const [filters, setFilters] = useState({
        type: "",
        transmission: "",
        engine: "",
        people: ""
    });

    const filteredCars = useMemo(() => {
        if(!cars) return cars;

        let filtered = cars;

        if (filters.type) {
            filtered = filtered.filter((car) =>
                car.type.toLowerCase().includes(filters.type.toLowerCase())
            );
        }
        if (filters.transmission) {
            filtered = filtered.filter((car) =>
                car.transmission.toLowerCase().includes(filters.transmission.toLowerCase())
            );
        }
        if (filters.engine) {
            filtered = filtered.filter((car) =>
                car.engine.toLowerCase().includes(filters.engine.toLowerCase())
            );
        }
        if (filters.people) {
            filtered = filtered.filter((car) =>
                car.people.toLowerCase().includes(filters.people.toLowerCase())
            );
        }

        return filtered;
    }, [filters, cars])

    const handleFilterChange = (filterName: string, filterValue: string) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterName]: filterValue
        }))
    }

    const clearFilters = () => {
        setFilters({
            type: "",
            transmission: "",
            engine: "",
            people: ""
        })
    }

    return (
        <div>
            <FilterCars setFilters={handleFilterChange} clearFilters={clearFilters} filters={filters}/>
            <ListCars cars={filteredCars} />
        </div>
    )
}
