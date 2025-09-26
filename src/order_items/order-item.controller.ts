import { Request, Response } from 'express';
import {
  createOrderItemService,
  getOrderItemsService,
  getOrderItemByIdService,
  updateOrderItemService,
  deleteOrderItemService,
  getOrderItemsByOrderIdService,
} from './order-item.service';
import { TIOrderItem } from '../Drizzle/schema'; 

// Create an order item controller
export const createOrderItemController = async (req: Request, res: Response) => {
  try {
    const orderItem = req.body as TIOrderItem;
    if (!orderItem.order_id || !orderItem.product_id || !orderItem.quantity || !orderItem.subtotal) {
      return res.status(400).json({ message: 'Missing required fields: order_id, product_id, quantity, and subtotal are required' });
    }
    const createOrderItem = await createOrderItemService(orderItem);
    if (!createOrderItem) {
      return res.status(400).json({ message: 'Order item not created' });
    }
    return res.status(201).json({ message: createOrderItem });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get all order items controller
export const getOrderItemsController = async (req: Request, res: Response) => {
  try {
    const orderItems = await getOrderItemsService();
    if (!orderItems) {
      return res.status(404).json({ message: 'No order items found' });
    }
    return res.status(200).json({ data: orderItems });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get order item by ID controller
export const getOrderItemByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const orderItem = await getOrderItemByIdService(id);
    if (!orderItem) {
      return res.status(404).json({ message: 'Order item not found' });
    }
    return res.status(200).json({ data: orderItem });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Update order item by ID controller
export const updateOrderItemController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const orderItem: TIOrderItem = req.body;
    const existingOrderItem = await getOrderItemByIdService(id);
    if (!existingOrderItem) {
      return res.status(404).json({ message: 'Order item not found' });
    }
    const result = await updateOrderItemService(id, orderItem);
    if (!result) {
      return res.status(400).json({ message: 'Order item not updated' });
    }
    return res.status(200).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Delete order item by ID controller
export const deleteOrderItemController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const existingOrderItem = await getOrderItemByIdService(id);
    if (!existingOrderItem) {
      return res.status(404).json({ message: 'Order item not found' });
    }
    const result = await deleteOrderItemService(id);
    if (!result) {
      return res.status(400).json({ message: 'Order item not deleted' });
    }
    return res.status(204).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get order items by order ID controller
export const getOrderItemsByOrderIdController = async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId);
    if (isNaN(orderId)) {
      return res.status(400).json({ message: 'Invalid Order ID' });
    }
    const orderItems = await getOrderItemsByOrderIdService(orderId);
    if (!orderItems) {
      return res.status(404).json({ message: 'No order items found for this order' });
    }
    return res.status(200).json({ data: orderItems });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};