import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Pagination, message, Modal, InputNumber, Space, Button } from 'antd';
import { RootState, AppDispatch } from '@/store';
import {
  setProducts,
  setLoading,
  setCurrentPage,
  setRecommendedProducts,
} from '@/store/slices/productSlice';
import {
  setCategories,
  setPriceRange,
  setSortBy,
  setSearchKeyword,
  setSelectedCategories,
} from '@/store/slices/filterSlice';
import { addToCart } from '@/store/slices/cartSlice';
import Header from '@/components/Header';
import FilterPanel from '@/components/FilterPanel';
import ProductCard from '@/components/ProductCard';
import ProductSkeleton from '@/components/ProductSkeleton';
import RecommendedProducts from '@/components/RecommendedProducts';
import { getProducts, getCategories, getRecommendedProducts } from '@/services/mockData';
import { useDebounce } from '@/hooks/useDebounce';
import { Product } from '@/store/slices/productSlice';
import type { CartItem } from '@/store/slices/cartSlice';

export default function ProductList() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    items: products,
    loading,
    currentPage,
    pageSize,
    total,
    recommendedProducts,
  } = useSelector((state: RootState) => state.products);
  const { categories, priceRange, sortBy, searchKeyword, selectedCategories } = useSelector(
    (state: RootState) => state.filters
  );

  const [specModalVisible, setSpecModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  // 防抖搜索关键词
  const debouncedKeyword = useDebounce(searchKeyword, 500);

  // 初始化分类
  useEffect(() => {
    const cats = getCategories();
    dispatch(setCategories(cats));
  }, [dispatch]);

  // 获取推荐商品
  useEffect(() => {
    const recommended = getRecommendedProducts(6);
    dispatch(setRecommendedProducts(recommended));
  }, [dispatch]);

  // 获取商品列表
  useEffect(() => {
    dispatch(setLoading(true));
    const timer = setTimeout(() => {
      const result = getProducts({
        page: currentPage,
        pageSize,
        category: selectedCategories.length > 0 ? selectedCategories[0] : undefined,
        priceMin: priceRange[0],
        priceMax: priceRange[1],
        sortBy,
        keyword: debouncedKeyword,
      });
      dispatch(setProducts(result));
    }, 300); // 模拟网络延迟

    return () => clearTimeout(timer);
  }, [dispatch, currentPage, pageSize, selectedCategories, priceRange, sortBy, debouncedKeyword]);

  const handleSearch = useCallback((keyword: string) => {
    dispatch(setSearchKeyword(keyword));
    dispatch(setCurrentPage(1));
  }, [dispatch]);

  const handleFilterChange = useCallback(
    (filters: { categories: string[]; priceRange: [number, number]; sortBy: any }) => {
      dispatch(setSelectedCategories(filters.categories));
      dispatch(setPriceRange(filters.priceRange));
      dispatch(setSortBy(filters.sortBy));
      dispatch(setCurrentPage(1));
    },
    [dispatch]
  );

  const handleResetFilters = useCallback(() => {
    dispatch(setSelectedCategories([]));
    dispatch(setPriceRange([0, 10000]));
    dispatch(setSortBy('relevance'));
    dispatch(setSearchKeyword(''));
    dispatch(setCurrentPage(1));
  }, [dispatch]);

  const handleAddToCart = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSpecs({});
    setQuantity(1);
    setSpecModalVisible(true);
  };

  const handleConfirmAddToCart = () => {
    if (!selectedProduct) return;

    // 检查是否选择了所有规格
    const requiredSpecs = selectedProduct.specs.map((s) => s.name);
    const selectedSpecKeys = Object.keys(selectedSpecs);

    if (requiredSpecs.length > 0 && selectedSpecKeys.length !== requiredSpecs.length) {
      message.warning('请选择所有规格');
      return;
    }

    const cartItem: CartItem = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      price: selectedProduct.price,
      quantity,
      image: selectedProduct.image,
      specs: selectedSpecs,
    };

    dispatch(addToCart(cartItem));
    message.success('已添加到购物车');
    setSpecModalVisible(false);
  };

  const handleViewDetail = (product: Product) => {
    // 导航到详情页
    window.location.href = `/product/${product.id}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={handleSearch} />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <Row gutter={[24, 24]}>
          {/* Sidebar - Filter Panel */}
          <Col xs={24} md={6} lg={5}>
            <FilterPanel
              categories={categories}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
            />
          </Col>

          {/* Main Content */}
          <Col xs={24} md={18} lg={19}>
            {/* Products Grid */}
            {loading ? (
              <ProductSkeleton count={pageSize} />
            ) : products.length > 0 ? (
              <>
                <Row gutter={[16, 16]} className="mb-6">
                  {products.map((product) => (
                    <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                      <ProductCard
                        product={product}
                        onAddToCart={handleAddToCart}
                        onViewDetail={handleViewDetail}
                      />
                    </Col>
                  ))}
                </Row>

                {/* Pagination */}
                <div className="flex justify-center py-6">
                  <Pagination
                    current={currentPage}
                    pageSize={pageSize}
                    total={total}
                    onChange={(page) => dispatch(setCurrentPage(page))}
                    showSizeChanger={false}
                  />
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">未找到符合条件的商品</p>
              </div>
            )}

            {/* Recommended Products */}
            <RecommendedProducts
              products={recommendedProducts}
              onAddToCart={handleAddToCart}
              onViewDetail={handleViewDetail}
            />
          </Col>
        </Row>
      </div>

      {/* Spec Selection Modal */}
      <Modal
        title="选择规格"
        open={specModalVisible}
        onOk={handleConfirmAddToCart}
        onCancel={() => setSpecModalVisible(false)}
      >
        <div className="space-y-4">
          {selectedProduct?.specs.map((spec) => (
            <div key={spec.name}>
              <p className="font-medium mb-2">{spec.name}</p>
              <Space wrap>
                {spec.values.map((value) => (
                  <Button
                    key={value}
                    type={selectedSpecs[spec.name] === value ? 'primary' : 'default'}
                    onClick={() =>
                      setSelectedSpecs({
                        ...selectedSpecs,
                        [spec.name]: value,
                      })
                    }
                  >
                    {value}
                  </Button>
                ))}
              </Space>
            </div>
          ))}

          <div>
            <p className="font-medium mb-2">数量</p>
            <InputNumber
              min={1}
              max={999}
              value={quantity}
              onChange={(value) => setQuantity(value || 1)}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
