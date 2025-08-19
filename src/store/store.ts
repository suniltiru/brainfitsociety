import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import testFlowReducer from './testFlowSlice';
import userReducer from './userSlice';

const store = configureStore({
  reducer: {
    ui: uiReducer,
    testFlow: testFlowReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
