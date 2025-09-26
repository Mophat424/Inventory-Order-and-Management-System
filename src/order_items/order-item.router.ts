import { Express } from 'express';
import {
  createOrderItemController,
  getOrderItemsController,
  getOrderItemByIdController,
  updateOrderItemController,
  deleteOrderItemController,
  getOrderItemsByOrderIdController,
} from './order-item.controller';

// Create order item
export const orderItem = (app: Express) => {
  app.route('/order-items').post(
    async (req, res, next) => {
      try {
        await createOrderItemController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get all order items
  app.route('/order-items').get(
    async (req, res, next) => {
      try {
        await getOrderItemsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get order item by ID
  app.route('/order-items/:id').get(
    async (req, res, next) => {
      try {
        await getOrderItemByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update order item by ID
  app.route('/order-items/:id').put(
    async (req, res, next) => {
      try {
        await updateOrderItemController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete order item by ID
  app.route('/order-items/:id').delete(
    async (req, res, next) => {
      try {
        await deleteOrderItemController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get order items by order ID
  app.route('/order-items/order/:orderId').get(
    async (req, res, next) => {
      try {
        await getOrderItemsByOrderIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default orderItem;