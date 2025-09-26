import { Express } from 'express';
import {
  createUserController,
  getUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from './auth.controller';

export const user = (app: Express) => {
  // Create user (register)
  app.route('/auth/register').post(
    async (req, res, next) => {
      try {
        await createUserController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get all users
  app.route('/auth/users').get(
    async (req, res, next) => {
      try {
        await getUsersController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get user by ID
  app.route('/auth/users/:id').get(
    async (req, res, next) => {
      try {
        await getUserByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update user by ID
  app.route('/auth/users/:id').put(
    async (req, res, next) => {
      try {
        await updateUserController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete user by ID
  app.route('/auth/users/:id').delete(
    async (req, res, next) => {
      try {
        await deleteUserController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default user;