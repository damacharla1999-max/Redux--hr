import { createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk';
import { leaveReducer } from './reducers';

// Combine all reducers
const rootReducer = combineReducers({
  leaves: leaveReducer,
});

// Create store with thunk middleware
export const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
