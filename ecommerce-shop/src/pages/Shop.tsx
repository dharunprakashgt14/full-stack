import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid, List, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product, FilterOptions } from '../types';
import { productService } from '../services/productService';

const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    category: '',
    priceRange: [0, 1000],
    brand: [],
    rating: 0,
    inStock: false,
    sortBy: 'name',
    sortOrder: 'asc'
  });

  // Mood & Color state
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // Mood presets mapped to tags
  const moodPresets = useMemo((): Record<string, string[]> => ({
    happy: ['bright','fun','yellow','smile','pastel'],
    romantic: ['red','rose','date-night','fragrance','silk'],
    cool: ['sunglasses','streetwear','sneakers','denim','navy'],
    calm: ['wellness','home-decor','yoga-mat','pastel','spa'],
    party: ['neon','glitter','club','bold','sequin'],
    sporty: ['running','gym','training','jersey'],
    luxury: ['leather','gold','premium','silk']
  }), []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.list();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get unique categories and brands
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map(p => p.category)));
    return uniqueCategories.sort();
  }, [products]);

  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(products.map(p => p.brand)));
    return uniqueBrands.sort();
  }, [products]);

  // Color inference for items without explicit color
  const colorWords = useMemo(() => [
    'red','blue','green','black','white','purple','yellow','orange','beige','pastel','navy','rose','pink','cream'
  ], []);
  const inferColor = useCallback((product: Product): string | null => {
    const explicit = (product as any).color as string | undefined;
    if (explicit) return explicit.toLowerCase();
    const hay = `${product.name} ${product.description ?? ''} ${(product.tags||[]).join(' ')}`.toLowerCase();
    for (const w of colorWords) {
      if (hay.includes(w)) {
        if (w === 'pink' || w === 'pastel') return 'pastel-pink';
        if (w === 'cream') return 'beige';
        if (w === 'rose') return 'red';
        return w;
      }
    }
    return null;
  }, [colorWords]);

  // Filter and search products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Search term filter
      if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !product.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !product.category.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !product.brand.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      // Brand filter
      if (filters.brand.length > 0 && !filters.brand.includes(product.brand)) {
        return false;
      }

      // Rating filter
      if (filters.rating > 0 && product.rating < filters.rating) {
        return false;
      }

      // Stock filter
      if (filters.inStock && !product.inStock) {
        return false;
      }

      // Mood filter by tags
      if (selectedMood) {
        const needles = new Set(moodPresets[selectedMood]?.map(t => t.toLowerCase()) || []);
        const hasMoodTag = product.tags?.some(t => needles.has(t.toLowerCase()));
        if (!hasMoodTag) return false;
      }

      // Color filter by product.color or inferred color/tags
      if (selectedColor) {
        const colorKey = selectedColor.toLowerCase();
        const colorFromField = (product as any).color?.toLowerCase();
        const inferred = inferColor(product);
        const tagHit = product.tags?.some(t => t.toLowerCase() === colorKey);
        if (!(colorFromField === colorKey || inferred === colorKey || tagHit)) return false;
      }

      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (filters.sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'newest':
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        case 'popular':
          aValue = a.reviewCount;
          bValue = b.reviewCount;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [products, searchTerm, filters, selectedMood, selectedColor, inferColor, moodPresets]);

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      priceRange: [0, 1000],
      brand: [],
      rating: 0,
      inStock: false,
      sortBy: 'name',
      sortOrder: 'asc'
    });
    setSearchTerm('');
  };

  const handleBrandToggle = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brand: prev.brand.includes(brand)
        ? prev.brand.filter(b => b !== brand)
        : [...prev.brand, brand]
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <div className="bg-slate-800 shadow-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-slate-100">Shop</h1>
              <p className="text-slate-300 mt-1">
                {filteredProducts.length} of {products.length} products
              </p>
            </div>
            
            {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-emerald-100 text-emerald-600'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  viewMode === 'list'
                    ? 'bg-emerald-100 text-emerald-600'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-slate-800 rounded-lg shadow-sm border border-slate-600 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-100">Filters</h2>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden p-2 text-slate-400 hover:text-slate-300"
                >
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${
                    showFilters ? 'rotate-180' : ''
                  }`} />
                </button>
              </div>

              <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
            {/* Mood Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Mood</label>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {[
                      { key: 'happy', label: '😊 Happy' },
                      { key: 'romantic', label: '😍 Romantic' },
                      { key: 'cool', label: '😎 Cool' },
                      { key: 'calm', label: '🧘 Calm' },
                      { key: 'party', label: '🎉 Party' },
                      { key: 'sporty', label: '🏃 Sporty' },
                      { key: 'luxury', label: '💎 Luxury' },
                    ].map(m => (
                      <button
                        key={m.key}
                        onClick={() => setSelectedMood(prev => (prev === m.key ? null : m.key))}
                        className={`px-3 py-1.5 rounded-full text-sm bg-slate-700 text-slate-200 hover:bg-slate-600 transition whitespace-nowrap ${selectedMood===m.key ? 'ring-2 ring-emerald-500 scale-105' : ''}`}
                      >{m.label}</button>
                    ))}
                  </div>
                </div>

            {/* Color Picker */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Color</label>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {[
                      { key:'red', value:'#ef4444' },
                      { key:'blue', value:'#3b82f6' },
                      { key:'green', value:'#22c55e' },
                      { key:'black', value:'#111827' },
                      { key:'white', value:'#ffffff' },
                      { key:'pastel-pink', value:'#f9a8d4' },
                      { key:'purple', value:'#a855f7' },
                      { key:'yellow', value:'#f59e0b' },
                      { key:'orange', value:'#f97316' },
                      { key:'beige', value:'#f5f5dc' },
                    ].map(c => (
                      <button
                        key={c.key}
                        title={c.key}
                        onClick={() => setSelectedColor(prev => (prev === c.key ? null : c.key))}
                        className={`w-7 h-7 rounded-full border-2 ${selectedColor===c.key ? 'ring-2 ring-emerald-500 scale-105' : ''}`}
                        style={{ backgroundColor: c.value, borderColor: '#334155' }}
                      />
                    ))}
                  </div>
                </div>
            {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Search
                  </label>
            <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-black placeholder-slate-500"
              />
                  </div>
            </div>

            {/* Category Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Category
                  </label>
              <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full p-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-black"
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

                {/* Price Range Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Price Range
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="10"
                      value={filters.priceRange[1]}
                      onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-slate-400">
                      <span>${filters.priceRange[0]}</span>
                      <span>${filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Brand
                  </label>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {brands.map(brand => (
                      <label key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.brand.includes(brand)}
                          onChange={() => handleBrandToggle(brand)}
                          className="rounded border-slate-600 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="ml-2 text-sm text-slate-300">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Minimum Rating
                  </label>
                  <select
                    value={filters.rating}
                    onChange={(e) => handleFilterChange('rating', parseInt(e.target.value))}
                    className="w-full p-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-black"
                  >
                    <option value={0}>Any Rating</option>
                    <option value={4}>4+ Stars</option>
                    <option value={3}>3+ Stars</option>
                    <option value={2}>2+ Stars</option>
                  </select>
                </div>

                {/* Stock Filter */}
                <div className="mb-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.inStock}
                      onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                      className="rounded border-slate-600 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="ml-2 text-sm text-slate-300">In Stock Only</span>
                  </label>
                </div>

                {/* Sort Options */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full p-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent mb-2 bg-white text-black"
                  >
                    <option value="name">Name</option>
                    <option value="price">Price</option>
                    <option value="rating">Rating</option>
                    <option value="newest">Newest</option>
                    <option value="popular">Popular</option>
                  </select>
              <select
                    value={filters.sortOrder}
                    onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
                    className="w-full p-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-black"
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
              </select>
            </div>

                {/* Clear Filters */}
                <button
                  onClick={clearFilters}
                  className="w-full py-2 px-4 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors duration-200"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>

        {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-slate-100 mb-2">No products found</h3>
                <p className="text-slate-400">Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-1'
              }`}>
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
                </AnimatePresence>
              </div>
            )}
          </div>
          </div>
      </div>
    </div>
  );
};

export default Shop;
