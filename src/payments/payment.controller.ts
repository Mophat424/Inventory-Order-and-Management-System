import { Request, Response } from 'express';
import {
  createPaymentService,
  getPaymentsService,
  getPaymentByIdService,
  updatePaymentService,
  deletePaymentService,
  getPaymentByOrderIdService,
} from './payment.service';
import { TIPayment } from '../Drizzle/schema'; 

// Create a payment controller
export const createPaymentController = async (req: Request, res: Response) => {
  try {
    const payment = req.body as TIPayment;
    if (!payment.order_id || !payment.amount || !payment.status || !payment.transaction_id) {
      return res.status(400).json({ message: 'Missing required fields: order_id, amount, status, and transaction_id are required' });
    }
    const createPayment = await createPaymentService(payment);
    if (!createPayment) {
      return res.status(400).json({ message: 'Payment not created' });
    }
    return res.status(201).json({ message: createPayment });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get all payments controller
export const getPaymentsController = async (req: Request, res: Response) => {
  try {
    const payments = await getPaymentsService();
    if (!payments) {
      return res.status(404).json({ message: 'No payments found' });
    }
    return res.status(200).json({ data: payments });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get payment by ID controller
export const getPaymentByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const payment = await getPaymentByIdService(id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    return res.status(200).json({ data: payment });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Update payment by ID controller
export const updatePaymentController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const payment: TIPayment = req.body;
    const existingPayment = await getPaymentByIdService(id);
    if (!existingPayment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    const result = await updatePaymentService(id, payment);
    if (!result) {
      return res.status(400).json({ message: 'Payment not updated' });
    }
    return res.status(200).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Delete payment by ID controller
export const deletePaymentController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const existingPayment = await getPaymentByIdService(id);
    if (!existingPayment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    const result = await deletePaymentService(id);
    if (!result) {
      return res.status(400).json({ message: 'Payment not deleted' });
    }
    return res.status(204).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get payment by order ID controller
export const getPaymentByOrderIdController = async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId);
    if (isNaN(orderId)) {
      return res.status(400).json({ message: 'Invalid Order ID' });
    }
    const payment = await getPaymentByOrderIdService(orderId);
    if (!payment) {
      return res.status(404).json({ message: 'No payment found for this order' });
    }
    return res.status(200).json({ data: payment });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};