import {ORDER_BURGER, type OrderBurgerAction} from "./burger-types";

export const orderBurger= ():OrderBurgerAction => ({
        type: ORDER_BURGER,
});