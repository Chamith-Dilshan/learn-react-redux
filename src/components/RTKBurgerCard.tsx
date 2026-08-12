import {useSelector, useDispatch} from "react-redux";
import type {RootState} from "../reduxToolkit/store";
import {burger_order} from "../reduxToolkit/features/burger/burgerSlice.ts";

const RTKBurgerCard = () => {
    // if you are using useSelector hook, you don't need a function like map
    // mapStateToProps(). we can access current state of the redux here
    const burgerBase = useSelector((state: RootState) => state.burger.burgerBase)
    // using useDispatch() we can avoid using function such as mapDispatchToProps() and using props to
    // integrate. this hook has direct reference to the redux store dispatch function.
    const dispatch = useDispatch();
    return(
        <div>
            <div>
                <h2>No. of RTK Burger available - {burgerBase}</h2>
            </div>
            <button
                type="button"
                className="counter"
                onClick={() => dispatch(burger_order())}
            >
                Order Pizza
            </button>
        </div>
    )
}

export default RTKBurgerCard;