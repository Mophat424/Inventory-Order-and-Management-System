import { Express } from 'express';
import {
  createOrderController,
  getOrdersController,
  getOrderByIdController,
  updateOrderController,
  deleteOrderController,
} from './order.controller';

// Create order
export const order = (app: Express) => {
  app.route('/orders').post(
    async (req, res, next) => {
      try {
        await createOrderController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get all orders
  app.route('/orders').get(
    async (req, res, next) => {
      try {
        await getOrdersController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get order by ID
  app.route('/orders/:id').get(
    async (req, res, next) => {
      try {
        await getOrderByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update order by ID
  app.route('/orders/:id').put(
    async (req, res, next) => {
      try {
        await updateOrderController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete order by ID
  app.route('/orders/:id').delete(
    async (req, res, next) => {
      try {
        await deleteOrderController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default order;