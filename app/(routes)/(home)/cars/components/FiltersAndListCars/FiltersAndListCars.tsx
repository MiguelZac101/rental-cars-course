import React from 'react'
import { FiltersAndListCarsProps } from './FiltersAndListCars.type'
import ListCars from '../ListCars/ListCars'

export default function FiltersAndListCars(props: FiltersAndListCarsProps) {
    const { cars } = props
    return (
        <div>
            <ListCars cars={cars}/>
        </div>
    )
}
