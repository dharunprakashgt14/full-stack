import { Product } from '../types';

// Ensure every product has exactly 2 images.
// - Include the primary image at index 0 (if missing)
// - Fill missing slots by repeating the last available image
// - Trim extra images to 2
function normalizeProductImages(product: Product): Product {
  const primary = product.image;
  const baseImages = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  let images = baseImages.slice();

  if (primary && !images.includes(primary)) {
    images = [primary, ...images];
  }

  // If no primary image provided but images exist, set primary from first image
  const finalPrimary = primary || images[0] || '';

  while (images.length < 2) {
    images.push(images[images.length - 1] || finalPrimary);
  }

  if (images.length > 2) {
    images = images.slice(0, 2);
  }

  return { ...product, image: finalPrimary, images };
}

const STORAGE_KEY = 'products_custom';

export const productService = {
  async list(): Promise<Product[]> {
    // Always try to fetch the latest products.json
    try {
      const res = await fetch('/products.json', { cache: 'no-store' as RequestCache });
      const remote = (await res.json()) as Product[];
      // Merge with any locally customized products (keep remote precedence by id)
      const storedRaw = localStorage.getItem(STORAGE_KEY);
      let merged = remote;
      if (storedRaw) {
        const stored = JSON.parse(storedRaw) as Product[];
        const seen = new Set(remote.map(p => p.id));
        merged = [...remote, ...stored.filter(p => !seen.has(p.id))];
      }
      const normalized = merged.map(normalizeProductImages);
      await this.saveAll(normalized);
      return normalized;
    } catch (e) {
      // Fallback to local storage if fetch fails
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Product[];
        return parsed.map(normalizeProductImages);
      }
      return [] as Product[];
    }
  },

  async saveAll(products: Product[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  },

  async create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    const list = await this.list();
    const now = new Date().toISOString();
    const newProduct: Product = { ...product, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
    const updated = [newProduct, ...list];
    await this.saveAll(updated);
    return newProduct;
  },

  async update(productId: string, updates: Partial<Product>): Promise<Product | null> {
    const list = await this.list();
    const idx = list.findIndex(p => p.id === productId);
    if (idx === -1) return null;
    const updated = { ...list[idx], ...updates, updatedAt: new Date().toISOString() } as Product;
    const next = [...list];
    next[idx] = updated;
    await this.saveAll(next);
    return updated;
  },

  async remove(productId: string): Promise<void> {
    const list = await this.list();
    const next = list.filter(p => p.id !== productId);
    await this.saveAll(next);
  }
};


