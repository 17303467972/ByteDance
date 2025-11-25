import { Card, Row, Col, Button } from 'antd';
import { Product } from '@/store/slices/productSlice';
import ProductCard from './ProductCard';
import { RightOutlined } from '@ant-design/icons';

interface RecommendedProductsProps {
  products: Product[];
  loading?: boolean;
  onAddToCart?: (product: Product) => void;
  onViewDetail?: (product: Product) => void;
}

export default function RecommendedProducts({
  products,
  loading = false,
  onAddToCart,
  onViewDetail,
}: RecommendedProductsProps) {
  if (!products.length && !loading) {
    return null;
  }

  return (
    <Card className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="inline-block w-1 h-6 bg-blue-600 rounded"></span>
          猜你喜欢
        </h2>
        <Button type="text" icon={<RightOutlined />}>
          查看更多
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        {products.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
              onViewDetail={onViewDetail}
            />
          </Col>
        ))}
      </Row>
    </Card>
  );
}
