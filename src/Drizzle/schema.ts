import { relations } from 'drizzle-orm';
import { pgTable, serial, text, varchar, integer, decimal, timestamp, pgEnum } from 'drizzle-orm/pg-core';

// Role Enum
export const RoleEnum = pgEnum('role', ['customer', 'staff', 'admin']);

// UserTable
export const UserTable = pgTable('users', {
  user_id: serial('user_id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  role: RoleEnum('role').notNull().default('customer'),
  created_at: timestamp('created_at').notNull().defaultNow(),
  updated_at: timestamp('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
});

// SupplierTable
export const SupplierTable = pgTable('suppliers', {
  supplier_id: serial('supplier_id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  contact: varchar('contact', { length: 255 }).notNull(),
  address: text('address').notNull(),
  created_at: timestamp('created_at').notNull().defaultNow(),
});

// ProductTable
export const ProductTable = pgTable('products', {
  product_id: serial('product_id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description').notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  stock: integer('stock').notNull(),
  supplier_id: integer('supplier_id').notNull().references(() => SupplierTable.supplier_id, { onDelete: 'cascade' }),
  created_at: timestamp('created_at').notNull().defaultNow(),
  updated_at: timestamp('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
});

// OrderTable
export const OrderTable = pgTable('orders', {
  order_id: serial('order_id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => UserTable.user_id, { onDelete: 'cascade' }),
  total_amount: decimal('total_amount', { precision: 10, scale: 2 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(), // e.g., 'pending', 'processing', 'shipped', 'delivered'
  created_at: timestamp('created_at').notNull().defaultNow(),
  updated_at: timestamp('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
});

// OrderItemTable
export const OrderItemTable = pgTable('order_items', {
  order_item_id: serial('order_item_id').primaryKey(),
  order_id: integer('order_id').notNull().references(() => OrderTable.order_id, { onDelete: 'cascade' }),
  product_id: integer('product_id').notNull().references(() => ProductTable.product_id, { onDelete: 'cascade' }),
  quantity: integer('quantity').notNull(),
  subtotal: decimal('subtotal', { precision: 10, scale: 2 }).notNull(),
});

// PaymentTable
export const PaymentTable = pgTable('payments', {
  payment_id: serial('payment_id').primaryKey(),
  order_id: integer('order_id').notNull().references(() => OrderTable.order_id, { onDelete: 'cascade' }).unique(), // One-to-one relationship
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(), // e.g., 'pending', 'completed', 'failed'
  transaction_id: varchar('transaction_id', { length: 255 }).notNull(),
  payment_date: timestamp('payment_date').notNull().defaultNow(),
});

// Relationships
export const UserRelations = relations(UserTable, ({ many }) => ({
  orders: many(OrderTable),
}));

export const SupplierRelations = relations(SupplierTable, ({ many }) => ({
  products: many(ProductTable),
}));

export const ProductRelations = relations(ProductTable, ({ one, many }) => ({
  supplier: one(SupplierTable, {
    fields: [ProductTable.supplier_id],
    references: [SupplierTable.supplier_id],
  }),
  orderItems: many(OrderItemTable),
}));

export const OrderRelations = relations(OrderTable, ({ one, many }) => ({
  user: one(UserTable, {
    fields: [OrderTable.user_id],
    references: [UserTable.user_id],
  }),
  orderItems: many(OrderItemTable),
  payment: one(PaymentTable, {
    fields: [OrderTable.order_id],
    references: [PaymentTable.order_id],
  }),
}));

export const OrderItemRelations = relations(OrderItemTable, ({ one }) => ({
  order: one(OrderTable, {
    fields: [OrderItemTable.order_id],
    references: [OrderTable.order_id],
  }),
  product: one(ProductTable, {
    fields: [OrderItemTable.product_id],
    references: [ProductTable.product_id],
  }),
}));

export const PaymentRelations = relations(PaymentTable, ({ one }) => ({
  order: one(OrderTable, {
    fields: [PaymentTable.order_id],
    references: [OrderTable.order_id],
  }),
}));

// Inferred Types
export type TIUser = typeof UserTable.$inferInsert;
export type TSUser = typeof UserTable.$inferSelect;

export type TISupplier = typeof SupplierTable.$inferInsert;
export type TSSupplier = typeof SupplierTable.$inferSelect;

export type TIProduct = typeof ProductTable.$inferInsert;
export type TSProduct = typeof ProductTable.$inferSelect;

export type TIOrder = typeof OrderTable.$inferInsert;
export type TSOrder = typeof OrderTable.$inferSelect;

export type TIOrderItem = typeof OrderItemTable.$inferInsert;
export type TSOrderItem = typeof OrderItemTable.$inferSelect;

export type TIPayment = typeof PaymentTable.$inferInsert;
export type TSPayment = typeof PaymentTable.$inferSelect;

export type TIRoleEnum = typeof RoleEnum.enumValues[number];