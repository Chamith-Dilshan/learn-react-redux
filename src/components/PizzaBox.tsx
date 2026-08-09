import {orderPizza} from "../redux";
import {connect} from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";

type PizzaBoxProps = {
  pizzaBase: number;
  orderPizza: () => void;
};

const pizzaBox = (props: PizzaBoxProps) => {
    console.log(props)
  return(
      <div>
          <div>
              <h2>No. of Pizza available - {props.pizzaBase}</h2>
          </div>
          <button
              type="button"
              className="counter"
              onClick={props.orderPizza}
          >
              Order Pizza
          </button>
      </div>
  )
}

const mapStateToProps =(state:RootState) =>{
    return{
        pizzaBase: state.pizzaBase
    }
}

const mapDispatchToProps=(dispatch: AppDispatch)=>{
    return{
        orderPizza: () => dispatch(orderPizza())
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(pizzaBox);