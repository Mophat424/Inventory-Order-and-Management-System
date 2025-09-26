import { Request, Response } from 'express';
import {
  createProductService,
  getProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService,
  getProductsBySupplierIdService,
} from './product.service';
import { TIProduct } from '../Drizzle/schema'; // Explicit import for type safety

// Create a product controller
export const createProductController = async (req: Request, res: Response) => {
  try {
    const product = req.body as TIProduct;
    if (!product.name || !product.description || !product.category || !product.price || !product.stock || !product.supplier_id) {
      return res.status(400).json({ message: 'Missing required fields: name, description, category, price, stock, and supplier_id are required' });
    }
    const createProduct = await createProductService(product);
    if (!createProduct) {
      return res.status(400).json({ message: 'Product not created' });
    }
    return res.status(201).json({ message: createProduct });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get all products controller
export const getProductsController = async (req: Request, res: Response) => {
  try {
    const products = await getProductsService();
    if (!products) {
      return res.status(404).json({ message: 'No products found' });
    }
    return res.status(200).json({ data: products });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get product by ID controller
export const getProductByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const product = await getProductByIdService(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json({ data: product });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Update product by ID controller
export const updateProductController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const product: TIProduct = req.body;
    const existingProduct = await getProductByIdService(id);
    if (!existingProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const result = await updateProductService(id, product);
    if (!result) {
      return res.status(400).json({ message: 'Product not updated' });
    }
    return res.status(200).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Delete product by ID controller
export const deleteProductController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const existingProduct = await getProductByIdService(id);
    if (!existingProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const result = await deleteProductService(id);
    if (!result) {
      return res.status(400).json({ message: 'Product not deleted' });
    }
    return res.status(204).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get products by supplier ID controller
export const getProductsBySupplierIdController = async (req: Request, res: Response) => {
  try {
    const supplierId = parseInt(req.params.supplierId);
    if (isNaN(supplierId)) {
      return res.status(400).json({ message: 'Invalid Supplier ID' });
    }
    const products = await getProductsBySupplierIdService(supplierId);
    if (!products) {
      return res.status(404).json({ message: 'No products found for this supplier' });
    }
    return res.status(200).json({ data: products });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};