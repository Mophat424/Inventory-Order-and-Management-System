import { Request, Response } from 'express';
import {
  createOrderService,
  getOrdersService,
  getOrderByIdService,
  updateOrderService,
  deleteOrderService,
} from './order.service';
import { TIOrder } from '../Drizzle/schema'; // Explicit import for type safety

// Create an order controller
export const createOrderController = async (req: Request, res: Response) => {
  try {
    const order = req.body as TIOrder;
    if (!order.user_id || !order.total_amount) {
      return res.status(400).json({ message: 'Missing required fields: user_id and total_amount are required' });
    }
    const createOrder = await createOrderService(order);
    if (!createOrder) {
      return res.status(400).json({ message: 'Order not created' });
    }
    return res.status(201).json({ message: createOrder });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get all orders controller
export const getOrdersController = async (req: Request, res: Response) => {
  try {
    const orders = await getOrdersService();
    if (!orders) {
      return res.status(404).json({ message: 'No orders found' });
    }
    return res.status(200).json({ data: orders });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get order by ID controller
export const getOrderByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const order = await getOrderByIdService(id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    return res.status(200).json({ data: order });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Update order by ID controller
export const updateOrderController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const order: TIOrder = req.body;
    const existingOrder = await getOrderByIdService(id);
    if (!existingOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    const result = await updateOrderService(id, order);
    if (!result) {
      return res.status(400).json({ message: 'Order not updated' });
    }
    return res.status(200).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Delete order by ID controller
export const deleteOrderController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const existingOrder = await getOrderByIdService(id);
    if (!existingOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    const result = await deleteOrderService(id);
    if (!result) {
      return res.status(400).json({ message: 'Order not deleted' });
    }
    return res.status(204).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};