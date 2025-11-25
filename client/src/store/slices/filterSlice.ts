import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'sales' | 'rating';
  searchKeyword: string;
  selectedCategories: string[];
}

const initialState: FilterState = {
  categories: [],
  priceRange: [0, 10000],
  sortBy: 'relevance',
  searchKeyword: '',
  selectedCategories: [],
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<string[]>) => {
      state.categories = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
    },
    setSortBy: (state, action: PayloadAction<FilterState['sortBy']>) => {
      state.sortBy = action.payload;
    },
    setSearchKeyword: (state, action: PayloadAction<string>) => {
      state.searchKeyword = action.payload;
    },
    setSelectedCategories: (state, action: PayloadAction<string[]>) => {
      state.selectedCategories = action.payload;
    },
    resetFilters: (state) => {
      state.priceRange = [0, 10000];
      state.sortBy = 'relevance';
      state.searchKeyword = '';
      state.selectedCategories = [];
    },
  },
});

export const {
  setCategories,
  setPriceRange,
  setSortBy,
  setSearchKeyword,
  setSelectedCategories,
  resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
