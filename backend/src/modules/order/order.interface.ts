import { Order, OrderStatus } from "../../generated/prisma/client.js";

export interface IOrderRepository {
  getOrderById(orderId: string): Promise<Order | null>;

  getOrdersByUserId(userId: string): Promise<Order[]>;

  updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order>;
}
