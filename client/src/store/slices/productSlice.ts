import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  sales: number;
  stock: number;
  description: string;
  specs: Array<{
    name: string;
    values: string[];
  }>;
  tags: string[];
}

export interface ProductState {
  items: Product[];
  loading: boolean;
  currentPage: number;
  pageSize: number;
  total: number;
  selectedProduct: Product | null;
  recommendedProducts: Product[];
}

const initialState: ProductState = {
  items: [],
  loading: false,
  currentPage: 1,
  pageSize: 12,
  total: 0,
  selectedProduct: null,
  recommendedProducts: [],
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<{ items: Product[]; total: number }>) => {
      state.items = action.payload.items;
      state.total = action.payload.total;
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
    },
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setRecommendedProducts: (state, action: PayloadAction<Product[]>) => {
      state.recommendedProducts = action.payload;
    },
  },
});

export const {
  setProducts,
  setLoading,
  setCurrentPage,
  setPageSize,
  setSelectedProduct,
  setRecommendedProducts,
} = productSlice.actions;

export default productSlice.reducer;
