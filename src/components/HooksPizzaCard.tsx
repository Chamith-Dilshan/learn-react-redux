import {useSelector, useDispatch} from "react-redux";
import type { RootState } from "../redux/store";
import {orderPizza} from "../redux";

const HooksPizzaCard = () => {
    // if you are using useSelector hook, you don't need a function like map
    // mapStateToProps(). we can access current state of the redux here
    const pizzaBase = useSelector((state: RootState) => state.pizza.pizzaBase)
    // using useDispatch() we can avoid using function such as mapDispatchToProps() and using props to
    // integrate. this hook has direct reference to the redux store dispatch function.
    const dispatch = useDispatch();
    return(
        <div>
            <div>
                <h2>No. of Pizza available - {pizzaBase}</h2>
            </div>
            <button
                type="button"
                className="counter"
                onClick={() => dispatch(orderPizza())}
            >
                Order Pizza
            </button>
        </div>
    )
}

export default HooksPizzaCard;