import {ORDER_BURGER, type OrderBurgerAction} from "./burger-types";

export const orderBurger= (number: number):OrderBurgerAction => ({
        type: ORDER_BURGER,
        payload: number
});