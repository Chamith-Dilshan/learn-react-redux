import { createLogger } from 'redux-logger';

// Export the **instance** of the middleware, not the factory function.
export const logger = createLogger({
    // ---- appearance -------------------------------------------------
    collapsed: true,          // each action appears as a collapsible group
    duration: true,           // shows “took X ms” for the reducer run
    timestamp: true,          // prepend a time‑stamp to each group header
    diff: true,               // shows a shallow diff of prev → next state
});