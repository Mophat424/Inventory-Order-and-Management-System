import { eq } from 'drizzle-orm';
import db from '../Drizzle/db';
import { TIUser, TSUser, UserTable } from '../Drizzle/schema';

// Create a user
export const createUserService = async (user: TIUser) => {
  const [inserted] = await db.insert(UserTable).values(user).returning();
  if (inserted) {
    return 'User created successfully';
  }
  return null;
};

// Get all users
export const getUsersService = async () => {
  const users = await db.query.UserTable.findMany();
  return users.length > 0 ? users : null;
};

// Get user by ID
export const getUserByIdService = async (id: number) => {
  const user = await db.query.UserTable.findFirst({
    where: eq(UserTable.user_id, id),
  });
  return user;
};

// Update user by ID
export const updateUserService = async (id: number, user: TIUser) => {
  const [updated] = await db
    .update(UserTable)
    .set(user)
    .where(eq(UserTable.user_id, id))
    .returning();
  return updated ? 'User updated successfully' : null;
};

// Delete user by ID
export const deleteUserService = async (id: number) => {
  const [deleted] = await db.delete(UserTable).where(eq(UserTable.user_id, id)).returning();
  return deleted ? 'User deleted successfully' : null;
};