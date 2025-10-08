import { Order } from '../types';

const STORAGE_KEY = 'orders';

export const orderService = {
  async list(): Promise<Order[]> {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as Order[];
  },

  async saveAll(orders: Order[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  },

  async create(order: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> {
    const list = await this.list();
    const newOrder: Order = {
      ...order,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: 'placed',
    };
    const next = [newOrder, ...list];
    await this.saveAll(next);
    return newOrder;
  },
};


