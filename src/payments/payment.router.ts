import { Express } from 'express';
import {
  createPaymentController,
  getPaymentsController,
  getPaymentByIdController,
  updatePaymentController,
  deletePaymentController,
  getPaymentByOrderIdController,
} from './payment.controller';

// Create payment
export const payment = (app: Express) => {
  app.route('/payments').post(
    async (req, res, next) => {
      try {
        await createPaymentController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get all payments
  app.route('/payments').get(
    async (req, res, next) => {
      try {
        await getPaymentsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get payment by ID
  app.route('/payments/:id').get(
    async (req, res, next) => {
      try {
        await getPaymentByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update payment by ID
  app.route('/payments/:id').put(
    async (req, res, next) => {
      try {
        await updatePaymentController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete payment by ID
  app.route('/payments/:id').delete(
    async (req, res, next) => {
      try {
        await deletePaymentController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get payment by order ID
  app.route('/payments/order/:orderId').get(
    async (req, res, next) => {
      try {
        await getPaymentByOrderIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default payment;