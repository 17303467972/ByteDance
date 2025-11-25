import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { loadCartFromStorage } from '@/store/slices/cartSlice';

const CART_STORAGE_KEY = 'ecommerce_cart';

export const useCartPersist = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);

  // 从 localStorage 加载购物车
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart);
        dispatch(loadCartFromStorage(cartData));
      } catch (error) {
        console.error('Failed to load cart from storage:', error);
      }
    }
  }, [dispatch]);

  // 保存购物车到 localStorage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);
};
