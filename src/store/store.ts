import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import testFlowReducer from './testFlowSlice';

const store = configureStore({
  reducer: {
    ui: uiReducer,
    testFlow: testFlowReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
