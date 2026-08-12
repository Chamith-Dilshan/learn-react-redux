import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import PizzaBox from "./components/PizzaCard.tsx";
import {Provider} from "react-redux";
import {store} from "./redux/store.ts";
import RTKStore  from "./reduxToolkit/store.ts";
import HooksPizzaCard from "./components/HooksPizzaCard.tsx";
import BurgerBox from "./components/BurgerCard.tsx";
import OrderManyBurgerCard from "./components/OrderManyBurgerCard.tsx";
import { ProductList } from './components/ProductList.tsx'
import RTKPizzaCard from "./components/RTKPizzaCard.tsx";
import RTKBurgerCard from "./components/RTKBurgerCard.tsx";
import OrderManyPizzaCard from "./components/OrderManyPizzaCard.tsx";
import {RTKProductList} from "./components/RTKProductList.tsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Learn React - Redux</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>
        {/*Add provider scope to the highest level of the tree you want.*/}
        {/*usually wrap your entier app inside the main.tsx file*/}
      <Provider store={store}>
          {/*Pizza Section*/}
          <section id="next-steps">
            <div id="docs">
                <PizzaBox/>
            </div>
            <div id="social">
                <HooksPizzaCard />
            </div>
          </section>
          {/*Burger Section*/}
          <section id="next-steps">
              <div id="docs">
                  <BurgerBox/>
              </div>
              <div id="social">
                  <OrderManyBurgerCard />
              </div>
          </section>
          {/*Api Section*/}
          <section id="next-steps">
              <ProductList />
          </section>
      </Provider>

        <Provider store={RTKStore}>
            {/*RTK Pizza Section*/}
            <section id="next-steps">
                <div id="docs">
                    <RTKPizzaCard/>
                </div>
                <div id="social">
                    <RTKBurgerCard />
                </div>
            </section>
            {/*RTK many Pizza Section*/}
            <section id="next-steps">
                <div id="docs">
                    <OrderManyPizzaCard/>
                </div>
            </section>
            {/*RTK Async Product Section*/}
            <section id="next-steps">
                <div id="docs">
                    <RTKProductList/>
                </div>
            </section>
        </Provider>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
