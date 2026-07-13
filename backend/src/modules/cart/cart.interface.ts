import { Cart, CartItem } from "../../generated/prisma/client.js";
import { CartWithItems } from "../../types/index.js";

export interface ICartRepository {
  getCartByUserId(userId: string): Promise<Cart | null>;

  createCart(userId: string): Promise<Cart>;

  getCartWithItems(userId: string): Promise<CartWithItems | null>;

  getCartItemsById(cartItemId: string): Promise<any>;

  addItem(
    cartId: string,
    productId: string,
    quantity: number,
  ): Promise<CartItem>;

  updateItemQuantity(cartItemId: string, quantity: number): Promise<CartItem>;

  removeItem(cartItemId: string): Promise<void>;

  clearCart(cartId: string): Promise<void>;
}
