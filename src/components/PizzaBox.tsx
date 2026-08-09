import {orderPizza} from "../redux";
import {connect} from "react-redux";

const pizzaBox = (props) => {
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

const mapStateToProps =(state) =>{
    return{
        pizzaBase: state.pizzaBase
    }
}

const mapDispatchToProps=(dispatch)=>{
    return{
        orderPizza: () => dispatch(orderPizza())
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(pizzaBox);