import db from './db';
import { UserTable, SupplierTable, ProductTable, OrderTable, OrderItemTable, PaymentTable, TIUser, TISupplier, TIProduct, TIOrder, TIOrderItem, TIPayment } from './schema';
import bcrypt from 'bcryptjs';

async function seed() {
  console.log('Seeding to database started...');

  // Hash passwords for users
  const hashedPassword1 = await bcrypt.hash('password123', 10);
  const hashedPassword2 = await bcrypt.hash('password456', 10);
  const hashedPassword3 = await bcrypt.hash('staff789', 10);
  const hashedPassword4 = await bcrypt.hash('admin101', 10);

  // Insert users
  await db.insert(UserTable).values([
    { name: 'John Doe', email: 'john.doe@example.com', password: hashedPassword1, role: 'customer', created_at: new Date(), updated_at: new Date() } satisfies TIUser,
    { name: 'Jane Smith', email: 'jane.smith@example.com', password: hashedPassword2, role: 'customer', created_at: new Date(), updated_at: new Date() } satisfies TIUser,
    { name: 'Alice Johnson', email: 'alice.johnson@example.com', password: hashedPassword3, role: 'staff', created_at: new Date(), updated_at: new Date() } satisfies TIUser,
    { name: 'Bob Williams', email: 'bob.williams@example.com', password: hashedPassword4, role: 'admin', created_at: new Date(), updated_at: new Date() } satisfies TIUser,
  ]);

  // Insert suppliers
  await db.insert(SupplierTable).values([
    { name: 'Tech Supplies Inc.', contact: 'contact@techsupplies.com', address: '123 Tech St, Nairobi', created_at: new Date() } satisfies TISupplier,
    { name: 'Gadget World', contact: 'info@gadgetworld.com', address: '456 Gadget Rd, Mombasa', created_at: new Date() } satisfies TISupplier,
    { name: 'ElectroMart', contact: 'support@electromart.com', address: '789 Electro Ave, Kisumu', created_at: new Date() } satisfies TISupplier,
    { name: 'Smart Devices Ltd.', contact: 'sales@smartdevices.com', address: '101 Smart Ln, Eldoret', created_at: new Date() } satisfies TISupplier,
  ]);

  // Insert products
  await db.insert(ProductTable).values([
    { name: 'Laptop Pro', description: 'High-performance laptop', category: 'Electronics', price: '1200.00', stock: 50, supplier_id: 1, created_at: new Date(), updated_at: new Date() } satisfies TIProduct,
    { name: 'Smartphone X', description: 'Latest smartphone model', category: 'Electronics', price: '800.00', stock: 100, supplier_id: 2, created_at: new Date(), updated_at: new Date() } satisfies TIProduct,
    { name: 'Wireless Headphones', description: 'Noise-canceling headphones', category: 'Accessories', price: '150.00', stock: 75, supplier_id: 3, created_at: new Date(), updated_at: new Date() } satisfies TIProduct,
    { name: 'Smart Watch', description: 'Fitness tracking smart watch', category: 'Wearables', price: '200.00', stock: 60, supplier_id: 4, created_at: new Date(), updated_at: new Date() } satisfies TIProduct,
  ]);

  // Insert orders
  await db.insert(OrderTable).values([
    { user_id: 1, total_amount: '1350.00', status: 'pending', created_at: new Date(), updated_at: new Date() } satisfies TIOrder,
    { user_id: 1, total_amount: '800.00', status: 'processing', created_at: new Date(Date.now() - 24 * 60 * 60 * 1000), updated_at: new Date() } satisfies TIOrder,
    { user_id: 2, total_amount: '1500.00', status: 'shipped', created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), updated_at: new Date() } satisfies TIOrder,
    { user_id: 2, total_amount: '350.00', status: 'delivered', created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), updated_at: new Date() } satisfies TIOrder,
  ]);

  // Insert order items
  await db.insert(OrderItemTable).values([
    { order_id: 1, product_id: 1, quantity: 1, subtotal: '1200.00' } satisfies TIOrderItem,
    { order_id: 1, product_id: 3, quantity: 1, subtotal: '150.00' } satisfies TIOrderItem,
    { order_id: 2, product_id: 2, quantity: 1, subtotal: '800.00' } satisfies TIOrderItem,
    { order_id: 3, product_id: 1, quantity: 1, subtotal: '1200.00' } satisfies TIOrderItem,
    { order_id: 3, product_id: 4, quantity: 1, subtotal: '300.00' } satisfies TIOrderItem,
    { order_id: 4, product_id: 3, quantity: 1, subtotal: '150.00' } satisfies TIOrderItem,
    { order_id: 4, product_id: 4, quantity: 1, subtotal: '200.00' } satisfies TIOrderItem,
  ]);

  // Insert payments
  await db.insert(PaymentTable).values([
    { order_id: 1, amount: '1350.00', status: 'pending', transaction_id: 'txn_001', payment_date: new Date() } satisfies TIPayment,
    { order_id: 2, amount: '800.00', status: 'completed', transaction_id: 'txn_002', payment_date: new Date(Date.now() - 24 * 60 * 60 * 1000) } satisfies TIPayment,
    { order_id: 3, amount: '1500.00', status: 'completed', transaction_id: 'txn_003', payment_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) } satisfies TIPayment,
    { order_id: 4, amount: '350.00', status: 'completed', transaction_id: 'txn_004', payment_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) } satisfies TIPayment,
  ]);

  console.log('Seeding to database completed successfully.');
  process.exit(0); // 0 means success
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1); // 1 means an error occurred
});