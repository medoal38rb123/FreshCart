export interface WishlistProduct {
  _id: string;
  title: string;
  price: number;
  quantity: number;
  imageCover: string;
  category?: { name: string };
}

export interface WishlistEntry {
  _id: string;
  product: WishlistProduct;
}
