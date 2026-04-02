export interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

export interface CartState {
  cartItems: CartItem[];
  totalAmount: number;
  totalItems: number;
  wishlistItems: CartItem[];
}
