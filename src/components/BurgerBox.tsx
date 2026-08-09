import {connect} from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import {orderBurger} from "../redux/features/burger/burger-actions.ts";

type BurgerBoxProps = {
    burgerBase: number;
    orderBurger: () => void;
};

// connect is a HOC(higher order component) so you should separate pure component from HOC.
// yeah, put them in separate files.
const BurgerBox = (props: BurgerBoxProps) => {
    console.log(props)
    return(
        <div>
            <div>
                <h2>No. of Burger available - {props.burgerBase}</h2>
            </div>
            <button
                type="button"
                className="counter"
                onClick={props.orderBurger}
            >
                Order Burger
            </button>
        </div>
    )
}

const mapStateToProps =(state:RootState) =>{
    return{
        burgerBase: state.burger.burgerBase
    }
}

const mapDispatchToProps=(dispatch: AppDispatch)=>{
    return{
        orderBurger: () => dispatch(orderBurger())
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(BurgerBox);