export const ORDER_PIZZA = "ORDER_PIZZA"  as const;

export type OrderPizzaAction = {
  type: typeof ORDER_PIZZA;
};

export type PizzaAction = OrderPizzaAction;