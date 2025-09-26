import { Request, Response } from 'express';
import {
  createSupplierService,
  getSuppliersService,
  getSupplierByIdService,
  updateSupplierService,
  deleteSupplierService,
} from './supplier.service';
import { TISupplier } from '../Drizzle/schema'; // Explicit import for type safety

// Create a supplier controller
export const createSupplierController = async (req: Request, res: Response) => {
  try {
    const supplier = req.body as TISupplier;
    if (!supplier.name || !supplier.contact || !supplier.address) {
      return res.status(400).json({ message: 'Missing required fields: name, contact, and address are required' });
    }
    const createSupplier = await createSupplierService(supplier);
    if (!createSupplier) {
      return res.status(400).json({ message: 'Supplier not created' });
    }
    return res.status(201).json({ message: createSupplier });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get all suppliers controller
export const getSuppliersController = async (req: Request, res: Response) => {
  try {
    const suppliers = await getSuppliersService();
    if (!suppliers) {
      return res.status(404).json({ message: 'No suppliers found' });
    }
    return res.status(200).json({ data: suppliers });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get supplier by ID controller
export const getSupplierByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const supplier = await getSupplierByIdService(id);
    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    return res.status(200).json({ data: supplier });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Update supplier by ID controller
export const updateSupplierController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const supplier: TISupplier = req.body;
    const existingSupplier = await getSupplierByIdService(id);
    if (!existingSupplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    const result = await updateSupplierService(id, supplier);
    if (!result) {
      return res.status(400).json({ message: 'Supplier not updated' });
    }
    return res.status(200).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Delete supplier by ID controller
export const deleteSupplierController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const existingSupplier = await getSupplierByIdService(id);
    if (!existingSupplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    const result = await deleteSupplierService(id);
    if (!result) {
      return res.status(400).json({ message: 'Supplier not deleted' });
    }
    return res.status(204).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};