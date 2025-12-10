import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

import notificationMiddleware from '../middleware/notificationMiddleware';
import rootReducer from './rootReducer';

const store = configureStore({
  reducer: {
    ...rootReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: true,
    }).concat([notificationMiddleware]),
});

export default store;

export const useAppSelector = useSelector;
export const useAppDispatch = () => useDispatch();
