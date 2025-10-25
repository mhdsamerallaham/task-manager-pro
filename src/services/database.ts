import * as SQLite from 'expo-sqlite';
import { Task } from '../types';

const db = SQLite.openDatabaseSync('tasks.db');

export const initDatabase = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL,
        priority TEXT NOT NULL,
        dueDate TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );
    `);
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

export const getAllTasks = async (): Promise<Task[]> => {
  try {
    const result = await db.getAllAsync<Task>('SELECT * FROM tasks ORDER BY createdAt DESC');
    return result;
  } catch (error) {
    console.error('Error getting tasks:', error);
    return [];
  }
};

export const getTaskById = async (id: string): Promise<Task | null> => {
  try {
    const result = await db.getFirstAsync<Task>('SELECT * FROM tasks WHERE id = ?', [id]);
    return result || null;
  } catch (error) {
    console.error('Error getting task:', error);
    return null;
  }
};

export const createTask = async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  const now = new Date().toISOString();

  const newTask: Task = {
    ...task,
    id,
    createdAt: now,
    updatedAt: now,
  };

  try {
    await db.runAsync(
      'INSERT INTO tasks (id, title, description, status, priority, dueDate, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [newTask.id, newTask.title, newTask.description, newTask.status, newTask.priority, newTask.dueDate, newTask.createdAt, newTask.updatedAt]
    );
    return newTask;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
};

export const updateTask = async (id: string, updates: Partial<Task>): Promise<void> => {
  const now = new Date().toISOString();

  try {
    const task = await getTaskById(id);
    if (!task) throw new Error('Task not found');

    const updatedTask = { ...task, ...updates, updatedAt: now };

    await db.runAsync(
      'UPDATE tasks SET title = ?, description = ?, status = ?, priority = ?, dueDate = ?, updatedAt = ? WHERE id = ?',
      [updatedTask.title, updatedTask.description, updatedTask.status, updatedTask.priority, updatedTask.dueDate, updatedTask.updatedAt, id]
    );
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
};

export const deleteTask = async (id: string): Promise<void> => {
  try {
    await db.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
};

export const getTasksByStatus = async (status: 'pending' | 'completed'): Promise<Task[]> => {
  try {
    const result = await db.getAllAsync<Task>(
      'SELECT * FROM tasks WHERE status = ? ORDER BY createdAt DESC',
      [status]
    );
    return result;
  } catch (error) {
    console.error('Error getting tasks by status:', error);
    return [];
  }
};
