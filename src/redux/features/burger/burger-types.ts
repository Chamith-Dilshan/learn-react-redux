export const ORDER_BURGER = "ORDER_BURGER" as const

export type OrderBurgerAction ={
    type: typeof ORDER_BURGER
    payload: number
}

export type BurgerAction = OrderBurgerAction
