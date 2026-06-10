import { ListCarsProps } from './ListCars.type'

export const ListCars = (props : ListCarsProps) => {

    const { cars } = props;

    return (
        <div className='grid grid-cols-2 gap-6 my-4 lg:grid-cols-4'>
            {
            cars.map((car) => (
                <p key={car.id}>
                    {car.name}
                </p>
            ))
            }
        </div>
    )
}
