import { Prisma } from "../../generated/prisma/client.js";
import  prisma  from "../../lib/prisma.js";
import { ICartRepository } from "./cart.interface.js";
import { CartWithItems } from "../../types/index.js";

export class CartRepository implements ICartRepository {
  async getCartByUserId(userId: string) {
    const cart = await prisma.cart.findUnique({
      where: {
        userId,
      },
    });

    return cart;
  }

  async createCart(userId: string) {
    const createdCart = await prisma.cart.create({
      data: {
        userId,
      },
    });

    return createdCart;
  }

  async getCartWithItems(userId: string): Promise<CartWithItems | null> {
    const cartWithItems = await prisma.cart.findUnique({
      where: {
        userId,
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return cartWithItems;
  }

  async getCartItemsById(cartItemId: string) {
    const cartItemWithProduct = await prisma.cartItem.findUnique({
      where: {
        id: cartItemId,
      },
      include: {
        product: true,
      },
    });

    return cartItemWithProduct;
  }

  async addItem(cartId: string, productId: string, quantity: number) {
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId,
          productId,
        },
      },
    });

    if (existingItem) {
      return prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: {
            increment: quantity,
          },
        },
      });
    }

    return prisma.cartItem.create({
      data: {
        cartId,
        productId,
        quantity,
      },
    });
  }

  async updateItemQuantity(cartItemId: string, quantity: number) {
    return prisma.cartItem.update({
      where: {
        id: cartItemId,
      },
      data: {
        quantity,
      },
    });
  }

  async removeItem(cartItemId: string) {
    await prisma.cartItem.delete({
      where: {
        id: cartItemId,
      },
    });
  }

  async clearCart(cartId: string) {
    await prisma.cartItem.deleteMany({
      where: {
        cartId,
      },
    });
  }
}
