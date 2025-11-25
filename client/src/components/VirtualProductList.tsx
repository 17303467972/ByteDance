import { useEffect, useState } from 'react';
import { List } from 'react-virtualized';
import { Row, Col } from 'antd';
import { Product } from '@/store/slices/productSlice';
import ProductCard from './ProductCard';

interface VirtualProductListProps {
  products: Product[];
  height?: number;
  itemsPerRow?: number;
  onAddToCart?: (product: Product) => void;
  onViewDetail?: (product: Product) => void;
}

export default function VirtualProductList({
  products,
  height = 800,
  itemsPerRow = 4,
  onAddToCart,
  onViewDetail,
}: VirtualProductListProps) {
  const [containerWidth, setContainerWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setContainerWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 计算每行的高度（包括卡片高度和间距）
  const rowHeight = 350; // 商品卡片高度 + 间距

  // 计算总行数
  const rowCount = Math.ceil(products.length / itemsPerRow);

  // 虚拟化行渲染
  const rowRenderer = ({ index, key, style }: { index: number; key: string; style: React.CSSProperties }) => {
    const startIdx = index * itemsPerRow;
    const endIdx = Math.min(startIdx + itemsPerRow, products.length);
    const rowProducts = products.slice(startIdx, endIdx);

    return (
      <div key={key} style={style} className="px-4">
        <Row gutter={[16, 16]}>
          {rowProducts.map((product) => (
            <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onViewDetail={onViewDetail}
              />
            </Col>
          ))}
          {/* 填充空列 */}
          {endIdx - startIdx < itemsPerRow &&
            Array.from({ length: itemsPerRow - (endIdx - startIdx) }).map((_, i) => (
              <Col key={`empty-${i}`} xs={24} sm={12} md={8} lg={6} />
            ))}
        </Row>
      </div>
    );
  };

  return (
    <List
      height={height}
      rowCount={rowCount}
      rowHeight={rowHeight}
      rowRenderer={rowRenderer}
      width={containerWidth}
    />
  );
}
