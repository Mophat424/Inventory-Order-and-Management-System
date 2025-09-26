import { eq } from 'drizzle-orm';
import db from '../Drizzle/db';
import { TISupplier, TSSupplier, SupplierTable } from '../Drizzle/schema';

// Create a supplier
export const createSupplierService = async (supplier: TISupplier) => {
  const [inserted] = await db.insert(SupplierTable).values(supplier).returning();
  if (inserted) {
    return 'Supplier created successfully';
  }
  return null;
};

// Get all suppliers
export const getSuppliersService = async () => {
  const suppliers = await db.query.SupplierTable.findMany();
  return suppliers.length > 0 ? suppliers : null;
};

// Get supplier by ID
export const getSupplierByIdService = async (id: number) => {
  const supplier = await db.query.SupplierTable.findFirst({
    where: eq(SupplierTable.supplier_id, id),
  });
  return supplier;
};

// Update supplier by ID
export const updateSupplierService = async (id: number, supplier: TISupplier) => {
  const [updated] = await db
    .update(SupplierTable)
    .set(supplier)
    .where(eq(SupplierTable.supplier_id, id))
    .returning();
  return updated ? 'Supplier updated successfully' : null;
};

// Delete supplier by ID
export const deleteSupplierService = async (id: number) => {
  const [deleted] = await db.delete(SupplierTable).where(eq(SupplierTable.supplier_id, id)).returning();
  return deleted ? 'Supplier deleted successfully' : null;
};