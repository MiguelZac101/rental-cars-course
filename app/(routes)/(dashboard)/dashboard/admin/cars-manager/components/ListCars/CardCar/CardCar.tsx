import { CardCarProps } from "./CardCar.type";

export default function CardCar(props:CardCarProps) {
    const { car } = props

    return (
        <div>{car.name}</div>
    )
}
