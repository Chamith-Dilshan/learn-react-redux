import {createStore, applyMiddleware} from "redux";
import rootReducer from "./root-reducer.ts";
import {logger} from "./logger.ts";
import { composeWithDevToolsLogOnlyInProduction } from '@redux-devtools/extension';
import {thunk} from "redux-thunk";

// need to add the settings for productions. read the readme on GitHub
export const store = createStore(
    rootReducer,
    composeWithDevToolsLogOnlyInProduction(applyMiddleware(logger,thunk))
)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch