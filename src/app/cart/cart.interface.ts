export interface CartProduct {
  _id: string;
  title: string;
  price: number;
  quantity: number;
  imageCover: string;
  category?: { name: string };
}

export interface CartItem {
  product: CartProduct;
  count: number;
  price: number;
}

export interface CartSnapshot {
  cartId: string | null;
  items: CartItem[];
}
