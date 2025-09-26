import { Express } from 'express';
import {
  createProductController,
  getProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
  getProductsBySupplierIdController,
} from './product.controller';

// Create product
export const product = (app: Express) => {
  app.route('/products').post(
    async (req, res, next) => {
      try {
        await createProductController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get all products
  app.route('/products').get(
    async (req, res, next) => {
      try {
        await getProductsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get product by ID
  app.route('/products/:id').get(
    async (req, res, next) => {
      try {
        await getProductByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update product by ID
  app.route('/products/:id').put(
    async (req, res, next) => {
      try {
        await updateProductController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete product by ID
  app.route('/products/:id').delete(
    async (req, res, next) => {
      try {
        await deleteProductController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get products by supplier ID
  app.route('/products/supplier/:supplierId').get(
    async (req, res, next) => {
      try {
        await getProductsBySupplierIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default product;