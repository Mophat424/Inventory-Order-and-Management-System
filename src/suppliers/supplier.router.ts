import { Express } from 'express';
import {
  createSupplierController,
  getSuppliersController,
  getSupplierByIdController,
  updateSupplierController,
  deleteSupplierController,
} from './supplier.controller';

export const supplier = (app: Express) => {
  // Create supplier
  app.route('/suppliers').post(
    async (req, res, next) => {
      try {
        await createSupplierController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get all suppliers
  app.route('/suppliers').get(
    async (req, res, next) => {
      try {
        await getSuppliersController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get supplier by ID
  app.route('/suppliers/:id').get(
    async (req, res, next) => {
      try {
        await getSupplierByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update supplier by ID
  app.route('/suppliers/:id').put(
    async (req, res, next) => {
      try {
        await updateSupplierController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete supplier by ID
  app.route('/suppliers/:id').delete(
    async (req, res, next) => {
      try {
        await deleteSupplierController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default supplier;