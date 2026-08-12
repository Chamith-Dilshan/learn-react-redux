import {useSelector, useDispatch} from "react-redux";
import type {RootState} from "../reduxToolkit/store";
import {pizza_order} from "../reduxToolkit/features/pizza/pizzaSlice.ts";

const RTKPizzaCard = () => {
    // if you are using useSelector hook, you don't need a function like map
    // mapStateToProps(). we can access current state of the redux here
    const pizzaBase = useSelector((state: RootState) => state.pizza.pizzaBase)
    // using useDispatch() we can avoid using function such as mapDispatchToProps() and using props to
    // integrate. this hook has direct reference to the redux store dispatch function.
    const dispatch = useDispatch();
    return(
        <div>
            <div>
                <h2>No. of RTK Pizza available - {pizzaBase}</h2>
            </div>
            <button
                type="button"
                className="counter"
                onClick={() => dispatch(pizza_order())}
            >
                Order Pizza
            </button>
        </div>
    )
}

export default RTKPizzaCard;