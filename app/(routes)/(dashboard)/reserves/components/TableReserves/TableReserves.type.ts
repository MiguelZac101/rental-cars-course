import { Order } from "@prisma/client";

export type TabbleReservesProps = {
    orders: Order[];
}