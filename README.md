# ⚛️ React Redux & RTK — The Complete Learning Guide

> A hands-on, step-by-step reference project for mastering **Redux** (the traditional way) and **Redux Toolkit (RTK)** (the modern way) — with TypeScript, React 19, middleware, async thunks, and real REST API integration.

---

![Learn RTK](public/learn-rtk.png)

---

## 📌 What You'll Learn

| Topic | Where |
|-------|-------|
| `mapStateToProps` & `mapDispatchToProps` with `connect()` | `src/redux/` |
| `useSelector` & `useDispatch` hooks | `src/redux/` |
| Custom middleware (`redux-logger`) | `src/redux/logger.ts` |
| `redux-thunk` for async actions | `src/redux/features/product/` |
| Redux DevTools integration | `src/redux/store.ts` |
| Manual Immer-style immutable updates | `src/redux/features/` |
| Full CRUD with Axios + REST API | `src/api/productApi.ts` |
| RTK `createSlice` & `configureStore` | `src/reduxToolkit/` |
| RTK `createAsyncThunk` | `src/reduxToolkit/features/product/` |
| Two separate Redux stores in one app | `src/App.tsx` |

---

## 🗂️ Project Structure

````aiignore
src/
├── api/
│   └── productApi.ts # Axios API calls (shared by both stores)
├── components/
│   ├── PizzaCard.tsx # connect() HOC — mapStateToProps/mapDispatchToProps
│   ├── HooksPizzaCard.tsx # useSelector + useDispatch hooks
│   ├── BurgerCard.tsx # connect() HOC approach
│   ├── OrderManyBurgerCard.tsx # Ordering multiple burgers (Redux)
│   ├── OrderManyPizzaCard.tsx # Ordering multiple pizzas (RTK)
│   ├── ProductList.tsx # Async CRUD — manual thunk (Redux)
│   ├── RTKPizzaCard.tsx # RTK slice — pizza
│   ├── RTKBurgerCard.tsx # RTK slice — burger
│   └── RTKProductList.tsx # Async CRUD — createAsyncThunk (RTK)
├── redux/ # 🟠 Traditional Redux (manual setup)
│   ├── features/
│   │   ├── pizza/ # Action types, action creators, reducer
│   │   ├── burger/ # Action types, action creators, reducer
│   │   └── product/ # Async thunks + full CRUD reducer
│   ├── index.ts # Re-exports all action creators
│   ├── logger.ts # Custom redux-logger config
│   ├── root-reducer.ts # combineReducers
│   └── store.ts # createStore + middleware + DevTools
└── reduxToolkit/ # 🔵 Redux Toolkit (modern setup)
├── features/
│   ├── pizza/pizzaSlice.ts # createSlice
│   ├── burger/burgerSlice.ts # createSlice
│   └── product/productSlice.ts # createSlice + createAsyncThunk
└── store.ts # configureStore
````

---

## 🏪 Two Stores, One App

This project intentionally runs **two separate Redux providers** simultaneously — making it easy to compare both approaches side by side:

```tsx
// App.tsx (simplified)

{/* 🟠 Traditional Redux Store */}
<Provider store={store}>
    <PizzaCard />          {/* connect() HOC */}
    <HooksPizzaCard />     {/* useSelector / useDispatch hooks */}
    <BurgerCard />
    <OrderManyBurgerCard />
    <ProductList />        {/* manual async thunks */}
</Provider>

{/* 🔵 Redux Toolkit Store */}
<Provider store={RTKStore}>
    <RTKPizzaCard />
    <RTKBurgerCard />
    <OrderManyPizzaCard />
    <RTKProductList />     {/* createAsyncThunk */}
</Provider>
```

## 🧭 Learning Path — Step by Step

### Step 1 — Traditional Redux (The Hard Way 🟠)
#### **1a. connect() HOC — mapStateToProps & mapDispatchToProps**
The "classic" React-Redux pattern. You describe what to read from the store and what actions to dispatch, and connect() passes them as props.

````aiignore
PizzaCard.tsx   →  connect(mapStateToProps, mapDispatchToProps)(PizzaCard)
BurgerCard.tsx  →  same pattern
````

#### **1b. Hooks — useSelector & useDispatch**
The cleaner, modern hooks API. No HOC boilerplate — directly access state and dispatch inside a functional component.


````aiignore
HooksPizzaCard.tsx  →  useSelector + useDispatch
````

#### **1c. Middleware — Logger & Thunk**
-   **`redux-logger`** — logs every dispatched action and the resulting state change in the DevTools console (collapsed, timestamped, with diffs).
-   **`redux-thunk`** — allows action creators to return a function (async thunk) instead of a plain object, enabling API calls before dispatching.


````aiignore
HooksPizzaCard.tsx  →  useSelector + useDispatch
````

#### **1c. Middleware — Logger & Thunk**
-   **`redux-logger`** — logs every dispatched action and the resulting state change in the DevTools console (collapsed, timestamped, with diffs).
-   **`redux-thunk`** — allows action creators to return a function (async thunk) instead of a plain object, enabling API calls before dispatching.

````aiignore
pnpm install --save @redux-devtools/extension
````

````
src/redux/logger.ts    →  custom logger configuration
src/redux/store.ts     →  applyMiddleware(logger, thunk)
````

#### **1d. Redux DevTools**
Integrated with `@redux-devtools/extension` using `composeWithDevToolsLogOnlyInProduction`, which enables the time-travel debugger in development and silently disables it in production.

#### 1e. Async Actions (Manual Thunks + Axios)

Full CRUD (`fetchProducts`, `addProduct`, `editProduct`, `deleteProduct`) wired up manually:

-   Dispatch a `START` action → show loading spinner
-   Await the Axios call
-   Dispatch `SUCCESS` with data **or** `ERROR` with a message

````aiignore
src/redux/features/product/product-actions.ts
src/api/productApi.ts
````


#### 1f. Immer for Immutable State

When writing reducers manually you must **never mutate** state directly. Normally you'd spread everything. **Immer** lets you write code that _looks_ like mutation, but is immutable under the hood.

✅ If you use RTK, Immer is already built-in — no extra setup needed!

----------

----------

### Step 2 — Redux Toolkit (The Modern Way 🔵)

RTK is the **officially recommended** approach. It eliminates boilerplate by bundling `createSlice`, `createAsyncThunk`, Immer, and DevTools automatically.

#### 2a. `configureStore`

Replaces `createStore + combineReducers + applyMiddleware`. Sets up Thunk middleware and DevTools automatically.

src/reduxToolkit/store.ts

#### 2b. `createSlice`

Combines action types, action creators, and the reducer into a single file. No more separate `*-types.ts`, `*-actions.ts`, and `*-reducers.ts` files.

src/reduxToolkit/features/pizza/pizzaSlice.ts  
src/reduxToolkit/features/burger/burgerSlice.ts

#### 2c. `createAsyncThunk` + `extraReducers`

Replaces manual `START/SUCCESS/ERROR` action triplets. RTK generates `pending`, `fulfilled`, and `rejected` action types automatically.

src/reduxToolkit/features/product/productSlice.ts

----------

----------


## 📦 Installation — pnpm Commands & Why Each Package

### Core Redux Stack

````aiignore
pnpm i redux react-redux
````

Why

`redux` - The core state management library

`react-redux` - React bindings — provides `Provider`, `connect()`, `useSelector`, `useDispatch`

----------

----------

### Middleware

````aiignore
pnpm i redux-thunk redux-logger  
pnpm i --save-dev @types/redux-logger
````

Why

`redux-thunk` - Lets action creators return `async` functions to perform side effects (API calls) before dispatching

`redux-logger` - Beautiful, collapsible console logs for every dispatched action (dev-only)

`@types/redux-logger` - TypeScript type definitions for `redux-logger`

----------

----------

### Redux DevTools

````aiignore
pnpm i @redux-devtools/extension
````

Why

`@redux-devtools/extension` - Connects to the Redux DevTools browser extension — enables time-travel debugging, action replay, and state inspection

----------

----------

### Immutable State Helpers

````aiignore
pnpm i immer
````

Why

`immer` - Write "mutating" code that's actually immutable. Essential for complex reducers without RTK. RTK bundles this automatically

----------

----------

### HTTP Client

````aiignore
pnpm i axios
````

Why

`axios` - Promise-based HTTP client for REST API calls. Cleaner than `fetch` — automatic JSON parsing, request/response interceptors, better error handling

----------

----------

### Redux Toolkit (RTK)

````aiignore
pnpm i @reduxjs/toolkit
````
why

`@reduxjs/toolkit` -
The all-in-one official Redux toolkit. Includes createSlice, createAsyncThunk, configureStore, Immer, and Thunk out of the box

## 🔑 Key Concepts Quick Reference


| Concept | Traditional Redux | Redux Toolkit|
|--|--|--|
| Store setup |  `createStore` + `combineReducers` + `applyMiddleware`|  `configureStore`|
| Actions| Separate type constants + action creators | Auto-generated by `createSlice`t|
Reducers|Manual switch/case + spread operator|`createSlice` reducers (Immer built-in)|
Async|Manual thunk functions + 3 action types|`createAsyncThunk` + `extraReducers`
Read state|`mapStateToProps` or `useSelector`|`useSelector`
Dispatch|`mapDispatchToProps` or `useDispatch`|`useDispatch`
DevTools|`composeWithDevTools` manually|Enabled by default in `configureStore`
Immutability|Manual spread / Immer manually|Immer built-in

## 🚀 Getting Started

# Clone the repo
````aiignore
git clone <your-repo-url>  
cd react-redux-examples
````

# Install all dependencies
````aiignore
pnpm install

````
# Start the development server
````aiignore
pnpm dev
````

Open [http://localhost:5173](http://localhost:5173) and install the [Redux DevTools](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd) browser extension to see all state changes in real time.

----------

----------

💡 Pro Tip: Always prefer Redux Toolkit for new projects. The traditional Redux setup in this repo exists purely as a teaching reference so you can appreciate exactly what RTK removes for you.

  
---
