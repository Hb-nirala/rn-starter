import { Timestamp } from "@firebase/firestore";

export interface Address {
  id?: string;
  userId?: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  landmark?: string;
  country: string;
  isDefault?: boolean;
  createdAt?: Timestamp;
}

export interface AddressState {
  addresses: Address[];
  totalAddresses: number;
}