import { ORDER_PIZZA, type OrderPizzaAction } from "./pizza-types";


export const orderPizza = (): OrderPizzaAction => ({
  type: ORDER_PIZZA,
});