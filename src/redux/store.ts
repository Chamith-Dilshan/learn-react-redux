import {createStore, applyMiddleware} from "redux";
import rootReducer from "./root-reducer.ts";
import {logger} from "./logger.ts";

export const store = createStore(rootReducer, applyMiddleware(logger))

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch