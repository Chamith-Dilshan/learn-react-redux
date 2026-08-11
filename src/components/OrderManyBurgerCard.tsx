import {useSelector, useDispatch} from "react-redux";
import type { RootState } from "../redux/store";
import {orderBurger} from "../redux";
import {useState} from "react";

const OrderManyBurgerCard = () => {
    // if you are using useSelector hook, you don't need a function like map
    // mapStateToProps(). we can access current state of the redux here
    const burgerBase = useSelector((state: RootState) => state.burger.burgerBase)
    // using useDispatch() we can avoid using function such as mapDispatchToProps() and using props to
    // integrate. this hook has direct reference to the redux store dispatch function.
    const dispatch = useDispatch();

    const [number, setNumber] = useState(1)
    return(
        <div>
            <div>
                <h2>No. of Burger available - {burgerBase}</h2>
            </div>
            <div className="flex flex-row gap-5">
                <input
                    type="number"
                    placeholder="Please Enter your order"
                    value={number}
                    className="bg-gray-600 text-white h-9"
                    onChange={(event)=> {
                        setNumber(parseInt(event.target.value));
                    }}/>
                <button
                    type="button"
                    className="counter"
                    onClick={() => dispatch(orderBurger(number))}
                >
                    Order Pizza
                </button>
            </div>
        </div>
    )
}

export default OrderManyBurgerCard;