import { eq } from 'drizzle-orm';
import db from '../Drizzle/db';
import { TIPayment, TSPayment, PaymentTable } from '../Drizzle/schema';

// Create a payment
export const createPaymentService = async (payment: TIPayment) => {
  const [inserted] = await db.insert(PaymentTable).values(payment).returning();
  if (inserted) {
    return 'Payment created successfully';
  }
  return null;
};

// Get all payments
export const getPaymentsService = async () => {
  const payments = await db.query.PaymentTable.findMany();
  return payments.length > 0 ? payments : null;
};

// Get payment by ID
export const getPaymentByIdService = async (id: number) => {
  const payment = await db.query.PaymentTable.findFirst({
    where: eq(PaymentTable.payment_id, id),
  });
  return payment;
};

// Update payment by ID
export const updatePaymentService = async (id: number, payment: TIPayment) => {
  const [updated] = await db
    .update(PaymentTable)
    .set(payment)
    .where(eq(PaymentTable.payment_id, id))
    .returning();
  return updated ? 'Payment updated successfully' : null;
};

// Delete payment by ID
export const deletePaymentService = async (id: number) => {
  const [deleted] = await db.delete(PaymentTable).where(eq(PaymentTable.payment_id, id)).returning();
  return deleted ? 'Payment deleted successfully' : null;
};

// Get payment by order ID
export const getPaymentByOrderIdService = async (orderId: number) => {
  const payment = await db.query.PaymentTable.findFirst({
    where: eq(PaymentTable.order_id, orderId),
  });
  return payment;
};