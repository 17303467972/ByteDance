import { useEffect, useState } from 'react';
import { useParams, Link } from 'wouter';
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  Button,
  InputNumber,
  Space,
  Tabs,
  Rate,
  Card,
  Divider,
  message,
  Spin,
  Empty,
} from 'antd';
import { ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import Header from '@/components/Header';
import { getProductDetail, getRecommendedProducts } from '@/services/mockData';
import { setSelectedProduct, setRecommendedProducts } from '@/store/slices/productSlice';
import { addToCart } from '@/store/slices/cartSlice';
import { RootState, AppDispatch } from '@/store';
import RecommendedProducts from '@/components/RecommendedProducts';
import type { Product } from '@/store/slices/productSlice';
import type { CartItem } from '@/store/slices/cartSlice';

export default function ProductDetail() {
  const dispatch = useDispatch<AppDispatch>();
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const recommendedProducts = useSelector((state: RootState) => state.products.recommendedProducts);

  useEffect(() => {
    if (id) {
      setLoading(true);
      const timer = setTimeout(() => {
        const detail = getProductDetail(id);
        setProduct(detail);
        setLoading(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [id]);

  useEffect(() => {
    const recommended = getRecommendedProducts(6);
    dispatch(setRecommendedProducts(recommended));
  }, [dispatch]);

  const handleAddToCart = () => {
    if (!product) return;

    // 检查是否选择了所有规格
    const requiredSpecs = product.specs.map((s) => s.name);
    const selectedSpecKeys = Object.keys(selectedSpecs);

    if (requiredSpecs.length > 0 && selectedSpecKeys.length !== requiredSpecs.length) {
      message.warning('请选择所有规格');
      return;
    }

    const cartItem: CartItem = {
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity,
      image: product.image,
      specs: selectedSpecs,
    };

    dispatch(addToCart(cartItem));
    message.success('已添加到购物车');
    setQuantity(1);
    setSelectedSpecs({});
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // 可以添加跳转到结算页面的逻辑
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <Spin size="large" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 no-underline">
              <ArrowLeftOutlined /> 返回列表
            </a>
          </Link>
          <Empty description="商品不存在" />
        </div>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button */}
        <Link href="/">
          <a className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 no-underline">
            <ArrowLeftOutlined /> 返回列表
          </a>
        </Link>

        {/* Product Detail */}
        <Card className="mb-6">
          <Row gutter={[32, 32]}>
            {/* Product Image */}
            <Col xs={24} md={12}>
              <div className="bg-gray-100 rounded-lg overflow-hidden sticky top-20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover"
                />
              </div>
            </Col>

            {/* Product Info */}
            <Col xs={24} md={12}>
              <div className="space-y-4">
                {/* Title */}
                <h1 className="text-3xl font-bold">{product.name}</h1>

                {/* Rating */}
                <div className="flex items-center gap-4">
                  <Rate disabled value={Math.round(product.rating)} />
                  <span className="text-gray-600">
                    {product.rating} 分 ({product.reviews} 条评价)
                  </span>
                </div>

                <Divider />

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-baseline gap-4">
                    <span className="text-4xl font-bold text-red-600">¥{product.price}</span>
                    {product.originalPrice > product.price && (
                      <>
                        <span className="text-xl text-gray-400 line-through">
                          ¥{product.originalPrice}
                        </span>
                        <span className="text-lg font-bold text-red-600">节省 {discount}%</span>
                      </>
                    )}
                  </div>
                  <p className="text-gray-600">已售 {product.sales} 件</p>
                </div>

                <Divider />

                {/* Stock */}
                <div className="flex items-center gap-4">
                  <span className="font-medium">库存：</span>
                  <span
                    className={`text-lg font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {product.stock > 0 ? `${product.stock} 件` : '缺货'}
                  </span>
                </div>

                <Divider />

                {/* Specs */}
                {product.specs.length > 0 && (
                  <div className="space-y-3">
                    {product.specs.map((spec) => (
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
                  </div>
                )}

                <Divider />

                {/* Quantity */}
                <div className="flex items-center gap-4">
                  <span className="font-medium">数量：</span>
                  <InputNumber
                    min={1}
                    max={product.stock}
                    value={quantity}
                    onChange={(value) => setQuantity(value || 1)}
                  />
                </div>

                <Divider />

                {/* Action Buttons */}
                <Space className="w-full" size="large">
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined />}
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className="flex-1"
                  >
                    加入购物车
                  </Button>
                  <Button
                    type="default"
                    size="large"
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    className="flex-1"
                  >
                    立即购买
                  </Button>
                </Space>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Product Description */}
        <Card title="商品详情" className="mb-6">
          <Tabs
            items={[
              {
                key: '1',
                label: '商品介绍',
                children: (
                  <div className="space-y-4">
                    <p>{product.description}</p>
                    <div className="bg-gray-100 p-4 rounded-lg">
                      <h3 className="font-bold mb-2">商品特点</h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>高质量材料，精心打造</li>
                        <li>专业设计，符合人体工学</li>
                        <li>完美的性价比</li>
                        <li>7天无理由退货</li>
                        <li>正品保证</li>
                      </ul>
                    </div>
                  </div>
                ),
              },
              {
                key: '2',
                label: '规格参数',
                children: (
                  <div className="space-y-2">
                    {product.specs.map((spec) => (
                      <div key={spec.name} className="flex justify-between border-b pb-2">
                        <span className="font-medium">{spec.name}：</span>
                        <span>{spec.values.join('、')}</span>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                key: '3',
                label: '用户评价',
                children: (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-600">暂无用户评价</p>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </Card>

        {/* Recommended Products */}
        <RecommendedProducts products={recommendedProducts} />
      </div>
    </div>
  );
}
