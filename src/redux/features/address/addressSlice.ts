import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Address, AddressState } from '../../../type/AddressTypes';

const initialState: AddressState = {
  addresses: [],
  totalAddresses: 0,
};

const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    setAddress: (state, action: PayloadAction<Address[]>) => {
      state.addresses = action.payload;
      state.totalAddresses = action.payload.length;
    },
    removeAddress: (state, action: PayloadAction<string>) => {
      console.log('removeAddress', action.payload);

      state.addresses = state.addresses.filter(
        address => address.id !== action.payload,
      );
      state.totalAddresses = state.addresses.length;
    },
    setDefaultAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.map(address => {
        if (address.id === action.payload) {
          return { ...address, isDefault: true };
        }
        return { ...address, isDefault: false };
      });
    },
  },
});

export const { setAddress, removeAddress, setDefaultAddress } =
  addressSlice.actions;
export default addressSlice.reducer;
