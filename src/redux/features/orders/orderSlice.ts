import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order, OrderState } from '../../../type/OrderTypes';

const initialState: OrderState = {
  orders: [],
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setOrdersList: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
    },
  },
});

export const { setOrdersList } = orderSlice.actions;
export default orderSlice.reducer;
