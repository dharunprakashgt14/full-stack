import React, { useEffect, useMemo, useState } from 'react';
// import { useAuth } from '../context/AuthContext';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import { Product, Order } from '../types';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';

const Admin: React.FC = () => {
  // const { user } = useAuth(); // Unused for now
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [draft, setDraft] = useState<Partial<Product>>({});

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const [p, o] = await Promise.all([productService.list(), orderService.list()]);
        setProducts(p);
        setOrders(o);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const startCreate = () => {
    setEditing({
      id: '',
      name: '',
      price: 0,
      description: '',
      shortDescription: '',
      image: '',
      images: [],
      category: '',
      brand: '',
      rating: 0,
      reviewCount: 0,
      inStock: true,
      stockQuantity: 0,
      tags: [],
      features: [],
      specifications: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setDraft({});
  };

  const startEdit = (product: Product) => {
    setEditing(product);
    setDraft(product);
  };

  const cancelEdit = () => {
    setEditing(null);
    setDraft({});
  };

  const saveProduct = async () => {
    if (!editing) return;
    if (!draft.name || draft.price == null) return;

    if (!editing.id) {
      const created = await productService.create({
        name: draft.name as string,
        price: Number(draft.price),
        originalPrice: draft.originalPrice,
        description: (draft.description as string) || '',
        shortDescription: (draft.shortDescription as string) || '',
        image: (draft.image as string) || '',
        images: (draft.images as string[]) || ((draft.image ? [draft.image] : []) as string[]),
        category: (draft.category as string) || 'General',
        subcategory: draft.subcategory,
        brand: (draft.brand as string) || 'Generic',
        rating: draft.rating ?? 0,
        reviewCount: draft.reviewCount ?? 0,
        inStock: draft.inStock ?? true,
        stockQuantity: draft.stockQuantity ?? 0,
        tags: draft.tags ?? [],
        features: draft.features ?? [],
        specifications: draft.specifications ?? {},
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      } as any);
      setProducts(prev => [created, ...prev]);
    } else {
      const updated = await productService.update(editing.id, draft as Product);
      if (updated) setProducts(prev => prev.map(p => (p.id === updated.id ? updated : p)));
    }

    setEditing(null);
    setDraft({});
  };

  const removeProduct = async (id: string) => {
    await productService.remove(id);
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const ordersTotal = useMemo(() => orders.reduce((sum, o) => sum + o.total, 0), [orders]);

  return (
    <div className="min-h-screen bg-slate-900 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-slate-100">Admin Dashboard</h1>
          <button onClick={startCreate} className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600">
            <Plus className="w-4 h-4" />
            <span>New Product</span>
          </button>
        </div>

        {isLoading ? (
          <div className="bg-slate-800 border border-slate-600 rounded-lg p-6">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Products */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-800 border border-slate-600 rounded-lg">
                <div className="p-4 border-b border-slate-600 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-100">Products</h2>
                </div>
                <div className="divide-y divide-slate-600">
                  {products.map(p => (
                    <div key={p.id} className="p-4 flex items-center">
                      <img src={p.image} alt={p.name} className="w-16 h-16 rounded object-cover mr-4" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-100 truncate">{p.name}</p>
                        <p className="text-sm text-slate-400">{p.category} • ${p.price}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button onClick={() => startEdit(p)} className="p-2 rounded hover:bg-slate-700">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => removeProduct(p.id)} className="p-2 rounded hover:bg-red-900/20 text-red-400 hover:bg-slate-700">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {products.length === 0 && (
                    <div className="p-6 text-slate-400">No products yet</div>
                  )}
                </div>
              </div>
            </div>

            {/* Orders */}
            <div className="space-y-4">
              <div className="bg-slate-800 border border-slate-600 rounded-lg">
                <div className="p-4 border-b border-slate-600">
                  <h2 className="text-lg font-semibold text-slate-100">Recent Orders</h2>
                </div>
                <div className="divide-y divide-slate-600 max-h-96 overflow-auto">
                  {orders.map(o => (
                    <div key={o.id} className="p-4">
                      <p className="font-medium text-slate-100">{o.customer.firstName} {o.customer.lastName}</p>
                      <p className="text-sm text-slate-400">{o.customer.email} • {new Date(o.createdAt).toLocaleString()}</p>
                      <p className="text-sm text-slate-300 mt-1">Items: {o.items.length} • Total: ${o.total.toFixed(2)}</p>
                    </div>
                  ))}
                  {orders.length === 0 && (
                    <div className="p-6 text-slate-400">No orders yet</div>
                  )}
                </div>
                <div className="p-4 border-t border-slate-600 text-sm text-slate-300">Total revenue: ${ordersTotal.toFixed(2)}</div>
              </div>
            </div>
          </div>
        )}

        {/* Editor Drawer */}
        {editing && (
          <div className="fixed inset-0 bg-black/40 flex items-end lg:items-center justify-center z-50">
            <div className="w-full max-w-2xl bg-slate-800 rounded-t-2xl lg:rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-slate-600 flex items-center justify-between">
                <h3 className="text-lg font-semibold">{editing.id ? 'Edit Product' : 'New Product'}</h3>
                <div className="flex items-center space-x-2">
                  <button onClick={saveProduct} className="inline-flex items-center space-x-2 px-3 py-1.5 bg-emerald-500 text-white rounded-md hover:bg-emerald-600">
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                  <button onClick={cancelEdit} className="p-2 rounded hover:bg-slate-700">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Name</label>
                  <input className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.name || ''} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Price</label>
                    <input type="number" className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.price ?? 0} onChange={e => setDraft(d => ({ ...d, price: Number(e.target.value) }))} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Original Price</label>
                    <input type="number" className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.originalPrice ?? 0} onChange={e => setDraft(d => ({ ...d, originalPrice: Number(e.target.value) }))} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Category</label>
                  <input className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.category || ''} onChange={e => setDraft(d => ({ ...d, category: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Brand</label>
                  <input className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.brand || ''} onChange={e => setDraft(d => ({ ...d, brand: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Image URL</label>
                  <input className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.image || ''} onChange={e => setDraft(d => ({ ...d, image: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Short Description</label>
                  <textarea className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.shortDescription || ''} onChange={e => setDraft(d => ({ ...d, shortDescription: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Description</label>
                  <textarea className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" rows={5} value={draft.description || ''} onChange={e => setDraft(d => ({ ...d, description: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Stock Quantity</label>
                    <input type="number" className="w-full px-3 py-2 border rounded-md bg-slate-700 border-slate-600" value={draft.stockQuantity ?? 0} onChange={e => setDraft(d => ({ ...d, stockQuantity: Number(e.target.value) }))} />
                  </div>
                  <div className="flex items-center space-x-2 mt-6">
                    <input type="checkbox" checked={draft.inStock ?? true} onChange={e => setDraft(d => ({ ...d, inStock: e.target.checked }))} />
                    <span className="text-sm text-slate-300">In Stock</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;


