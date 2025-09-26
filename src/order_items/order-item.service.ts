import { eq } from 'drizzle-orm';
import db from '../Drizzle/db';
import { TIOrderItem, TSOrderItem, OrderItemTable } from '../Drizzle/schema';

// Create an order item
export const createOrderItemService = async (orderItem: TIOrderItem) => {
  const [inserted] = await db.insert(OrderItemTable).values(orderItem).returning();
  if (inserted) {
    return 'Order item created successfully';
  }
  return null;
};

// Get all order items
export const getOrderItemsService = async () => {
  const orderItems = await db.query.OrderItemTable.findMany();
  return orderItems.length > 0 ? orderItems : null;
};

// Get order item by ID
export const getOrderItemByIdService = async (id: number) => {
  const orderItem = await db.query.OrderItemTable.findFirst({
    where: eq(OrderItemTable.order_item_id, id),
  });
  return orderItem;
};

// Update order item by ID
export const updateOrderItemService = async (id: number, orderItem: TIOrderItem) => {
  const [updated] = await db
    .update(OrderItemTable)
    .set(orderItem)
    .where(eq(OrderItemTable.order_item_id, id))
    .returning();
  return updated ? 'Order item updated successfully' : null;
};

// Delete order item by ID
export const deleteOrderItemService = async (id: number) => {
  const [deleted] = await db.delete(OrderItemTable).where(eq(OrderItemTable.order_item_id, id)).returning();
  return deleted ? 'Order item deleted successfully' : null;
};

// Get order items by order ID
export const getOrderItemsByOrderIdService = async (orderId: number) => {
  const orderItems = await db.query.OrderItemTable.findMany({
    where: eq(OrderItemTable.order_id, orderId),
  });
  return orderItems.length > 0 ? orderItems : null;
};