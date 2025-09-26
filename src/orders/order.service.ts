import { eq } from 'drizzle-orm';
import db from '../Drizzle/db';
import { TIOrder, TSOrder, OrderTable } from '../Drizzle/schema';

// Create an order
export const createOrderService = async (order: TIOrder) => {
  const [inserted] = await db.insert(OrderTable).values(order).returning();
  if (inserted) {
    return 'Order created successfully';
  }
  return null;
};

// Get all orders
export const getOrdersService = async () => {
  const orders = await db.query.OrderTable.findMany();
  return orders.length > 0 ? orders : null;
};

// Get order by ID
export const getOrderByIdService = async (id: number) => {
  const order = await db.query.OrderTable.findFirst({
    where: eq(OrderTable.order_id, id),
  });
  return order;
};

// Update order by ID
export const updateOrderService = async (id: number, order: TIOrder) => {
  const [updated] = await db
    .update(OrderTable)
    .set(order)
    .where(eq(OrderTable.order_id, id))
    .returning();
  return updated ? 'Order updated successfully' : null;
};

// Delete order by ID
export const deleteOrderService = async (id: number) => {
  const [deleted] = await db.delete(OrderTable).where(eq(OrderTable.order_id, id)).returning();
  return deleted ? 'Order deleted successfully' : null;
};