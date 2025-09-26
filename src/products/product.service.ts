import { eq } from 'drizzle-orm';
import db from '../Drizzle/db';
import { TIProduct, TSProduct, ProductTable } from '../Drizzle/schema';

// Create a product
export const createProductService = async (product: TIProduct) => {
  const [inserted] = await db.insert(ProductTable).values(product).returning();
  if (inserted) {
    return 'Product created successfully';
  }
  return null;
};

// Get all products
export const getProductsService = async () => {
  const products = await db.query.ProductTable.findMany();
  return products.length > 0 ? products : null;
};

// Get product by ID
export const getProductByIdService = async (id: number) => {
  const product = await db.query.ProductTable.findFirst({
    where: eq(ProductTable.product_id, id),
  });
  return product;
};

// Update product by ID
export const updateProductService = async (id: number, product: TIProduct) => {
  const [updated] = await db
    .update(ProductTable)
    .set(product)
    .where(eq(ProductTable.product_id, id))
    .returning();
  return updated ? 'Product updated successfully' : null;
};

// Delete product by ID
export const deleteProductService = async (id: number) => {
  const [deleted] = await db.delete(ProductTable).where(eq(ProductTable.product_id, id)).returning();
  return deleted ? 'Product deleted successfully' : null;
};

// Get products by supplier ID (optional feature for admin/staff)
export const getProductsBySupplierIdService = async (supplierId: number) => {
  const products = await db.query.ProductTable.findMany({
    where: eq(ProductTable.supplier_id, supplierId),
  });
  return products.length > 0 ? products : null;
};