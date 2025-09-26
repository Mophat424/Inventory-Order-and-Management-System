import { Request, Response } from 'express';
import {
  createUserService,
  getUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
} from './auth.service';
import bcrypt from 'bcryptjs';
import { TIUser } from '../Drizzle/schema'; 

// Create a user controller
export const createUserController = async (req: Request, res: Response) => {
  try {
    const user = req.body as TIUser; // Type assertion to TIUser
    if (!user.name || !user.email || !user.password) {
      return res.status(400).json({ message: 'Missing required fields: name, email, and password are required' });
    }
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const userWithHashedPassword = { ...user, password: hashedPassword };

    const createUser = await createUserService(userWithHashedPassword);
    if (!createUser) {
      return res.status(400).json({ message: 'User not created' });
    }
    return res.status(201).json({ message: createUser });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get all users controller
export const getUsersController = async (req: Request, res: Response) => {
  try {
    const users = await getUsersService();
    if (!users) {
      return res.status(404).json({ message: 'No users found' });
    }
    return res.status(200).json({ data: users });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Get user by ID controller
export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const user = await getUserByIdService(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ data: user });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Update user by ID controller
export const updateUserController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const user: TIUser = req.body;
    if (user.password) {
      user.password = await bcrypt.hash(user.password, 10);
    }
    const existingUser = await getUserByIdService(id);
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    const result = await updateUserService(id, user);
    if (!result) {
      return res.status(400).json({ message: 'User not updated' });
    }
    return res.status(200).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};

// Delete user by ID controller
export const deleteUserController = async (req: Request, res: Response) => { // Fixed 'Response' to 'res'
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const existingUser = await getUserByIdService(id);
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    const result = await deleteUserService(id);
    if (!result) {
      return res.status(400).json({ message: 'User not deleted' });
    }
    return res.status(204).json({ message: result });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
};