import { describe, it, expect, beforeEach } from 'vitest';
import { store } from '../store';
import {
  setProducts,
  setLoading,
  setCurrentPage,
  setSelectedProduct,
  setRecommendedProducts,
} from '../store/slices/productSlice';
import {
  setCategories,
  setPriceRange,
  setSortBy,
  setSearchKeyword,
  setSelectedCategories,
  resetFilters,
} from '../store/slices/filterSlice';
import {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
} from '../store/slices/cartSlice';
import { getProducts, getCategories, getRecommendedProducts, getProductDetail } from '../services/mockData';

describe('Redux Store', () => {
  beforeEach(() => {
    // 重置 store 状态
    store.dispatch(setProducts({ items: [], total: 0 }));
    store.dispatch(clearCart());
    store.dispatch(resetFilters());
  });

  describe('Product Slice', () => {
    it('should set products', () => {
      const mockProducts = {
        items: [
          {
            id: '1',
            name: 'Test Product',
            price: 100,
            originalPrice: 150,
            category: 'Test',
            image: 'test.jpg',
            rating: 4.5,
            reviews: 100,
            sales: 500,
            stock: 10,
            description: 'Test description',
            specs: [],
            tags: [],
          },
        ],
        total: 1,
      };

      store.dispatch(setProducts(mockProducts));
      const state = store.getState().products;

      expect(state.items).toHaveLength(1);
      expect(state.items[0].name).toBe('Test Product');
      expect(state.total).toBe(1);
      expect(state.loading).toBe(false);
    });

    it('should set loading state', () => {
      store.dispatch(setLoading(true));
      expect(store.getState().products.loading).toBe(true);

      store.dispatch(setLoading(false));
      expect(store.getState().products.loading).toBe(false);
    });

    it('should set current page', () => {
      store.dispatch(setCurrentPage(2));
      expect(store.getState().products.currentPage).toBe(2);
    });
  });

  describe('Filter Slice', () => {
    it('should set categories', () => {
      const categories = ['Electronics', 'Clothing', 'Food'];
      store.dispatch(setCategories(categories));
      expect(store.getState().filters.categories).toEqual(categories);
    });

    it('should set price range', () => {
      store.dispatch(setPriceRange([100, 500]));
      expect(store.getState().filters.priceRange).toEqual([100, 500]);
    });

    it('should set sort by', () => {
      store.dispatch(setSortBy('price-asc'));
      expect(store.getState().filters.sortBy).toBe('price-asc');
    });

    it('should set search keyword', () => {
      store.dispatch(setSearchKeyword('test'));
      expect(store.getState().filters.searchKeyword).toBe('test');
    });

    it('should set selected categories', () => {
      store.dispatch(setSelectedCategories(['Electronics']));
      expect(store.getState().filters.selectedCategories).toEqual(['Electronics']);
    });

    it('should reset filters', () => {
      store.dispatch(setSelectedCategories(['Electronics']));
      store.dispatch(setPriceRange([100, 500]));
      store.dispatch(setSortBy('price-desc'));
      store.dispatch(setSearchKeyword('test'));

      store.dispatch(resetFilters());

      const filters = store.getState().filters;
      expect(filters.selectedCategories).toEqual([]);
      expect(filters.priceRange).toEqual([0, 10000]);
      expect(filters.sortBy).toBe('relevance');
      expect(filters.searchKeyword).toBe('');
    });
  });

  describe('Cart Slice', () => {
    it('should add item to cart', () => {
      const cartItem = {
        productId: '1',
        productName: 'Test Product',
        price: 100,
        quantity: 1,
        image: 'test.jpg',
        specs: { color: 'red' },
      };

      store.dispatch(addToCart(cartItem));
      const state = store.getState().cart;

      expect(state.items).toHaveLength(1);
      expect(state.items[0].productId).toBe('1');
      expect(state.totalQuantity).toBe(1);
      expect(state.totalPrice).toBe(100);
    });

    it('should merge items with same product and specs', () => {
      const cartItem = {
        productId: '1',
        productName: 'Test Product',
        price: 100,
        quantity: 1,
        image: 'test.jpg',
        specs: { color: 'red' },
      };

      store.dispatch(addToCart(cartItem));
      store.dispatch(addToCart(cartItem));

      const state = store.getState().cart;
      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(2);
      expect(state.totalQuantity).toBe(2);
      expect(state.totalPrice).toBe(200);
    });

    it('should remove item from cart', () => {
      const cartItem = {
        productId: '1',
        productName: 'Test Product',
        price: 100,
        quantity: 1,
        image: 'test.jpg',
        specs: { color: 'red' },
      };

      store.dispatch(addToCart(cartItem));
      store.dispatch(removeFromCart({ productId: '1', specs: { color: 'red' } }));

      const state = store.getState().cart;
      expect(state.items).toHaveLength(0);
      expect(state.totalQuantity).toBe(0);
      expect(state.totalPrice).toBe(0);
    });

    it('should update cart item quantity', () => {
      const cartItem = {
        productId: '1',
        productName: 'Test Product',
        price: 100,
        quantity: 1,
        image: 'test.jpg',
        specs: { color: 'red' },
      };

      store.dispatch(addToCart(cartItem));
      store.dispatch(
        updateCartItemQuantity({ productId: '1', specs: { color: 'red' }, quantity: 5 })
      );

      const state = store.getState().cart;
      expect(state.items[0].quantity).toBe(5);
      expect(state.totalQuantity).toBe(5);
      expect(state.totalPrice).toBe(500);
    });

    it('should clear cart', () => {
      const cartItem = {
        productId: '1',
        productName: 'Test Product',
        price: 100,
        quantity: 2,
        image: 'test.jpg',
        specs: { color: 'red' },
      };

      store.dispatch(addToCart(cartItem));
      store.dispatch(clearCart());

      const state = store.getState().cart;
      expect(state.items).toHaveLength(0);
      expect(state.totalQuantity).toBe(0);
      expect(state.totalPrice).toBe(0);
    });
  });
});

describe('Mock Data Service', () => {
  it('should get categories', () => {
    const categories = getCategories();
    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBeGreaterThan(0);
  });

  it('should get products with pagination', () => {
    const result = getProducts({ page: 1, pageSize: 10 });
    expect(result.items).toBeDefined();
    expect(result.total).toBeDefined();
    expect(result.items.length).toBeLessThanOrEqual(10);
  });

  it('should filter products by category', () => {
    const categories = getCategories();
    const result = getProducts({
      page: 1,
      pageSize: 100,
      category: categories[0],
    });

    expect(result.items.every((p) => p.category === categories[0])).toBe(true);
  });

  it('should filter products by price range', () => {
    const result = getProducts({
      page: 1,
      pageSize: 100,
      priceMin: 100,
      priceMax: 500,
    });

    expect(result.items.every((p) => p.price >= 100 && p.price <= 500)).toBe(true);
  });

  it('should sort products by price ascending', () => {
    const result = getProducts({
      page: 1,
      pageSize: 100,
      sortBy: 'price-asc',
    });

    for (let i = 1; i < result.items.length; i++) {
      expect(result.items[i].price).toBeGreaterThanOrEqual(result.items[i - 1].price);
    }
  });

  it('should sort products by price descending', () => {
    const result = getProducts({
      page: 1,
      pageSize: 100,
      sortBy: 'price-desc',
    });

    for (let i = 1; i < result.items.length; i++) {
      expect(result.items[i].price).toBeLessThanOrEqual(result.items[i - 1].price);
    }
  });

  it('should get product detail', () => {
    const result = getProducts({ page: 1, pageSize: 1 });
    if (result.items.length > 0) {
      const product = getProductDetail(result.items[0].id);
      expect(product).toBeDefined();
      expect(product?.id).toBe(result.items[0].id);
    }
  });

  it('should get recommended products', () => {
    const recommended = getRecommendedProducts(6);
    expect(recommended.length).toBeLessThanOrEqual(6);
    expect(Array.isArray(recommended)).toBe(true);
  });
});
