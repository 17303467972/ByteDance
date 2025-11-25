import { Card, Button, Badge, Rate, Tag, Space } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { Link } from 'wouter';
import { Product } from '@/store/slices/productSlice';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onViewDetail?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetail }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <Card
      hoverable
      className="h-full flex flex-col"
      cover={
        <div className="relative bg-gray-100 overflow-visible group">
          <img
            alt={product.name}
            src={product.image}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {discount > 0 && (
            <div className="absolute top-0 right-0 bg-red-600 text-white px-2 py-1 rounded-bl-lg font-bold text-sm">
              -{discount}%
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-bold">缺货</span>
            </div>
          )}
        </div>
      }
    >
      <div className="flex flex-col h-full">
        {/* Tags */}
        <div className="mb-2 flex flex-wrap gap-1">
          {product.tags.slice(0, 2).map((tag) => (
            <Tag key={tag} color="blue" className="text-xs">
              {tag}
            </Tag>
          ))}
        </div>

        {/* Product Name */}
        <Link href={`/product/${product.id}`}>
          <a className="font-semibold text-sm line-clamp-2 hover:text-blue-600 no-underline mb-2">
            {product.name}
          </a>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <Rate disabled value={Math.round(product.rating)} className="text-xs" />
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="mb-3 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-red-600">¥{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">¥{product.originalPrice}</span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">已售 {product.sales}</p>
        </div>

        {/* Actions */}
        <Space className="w-full" size="small">
          <Button
            type="primary"
            block
            size="small"
            icon={<ShoppingCartOutlined />}
            disabled={product.stock === 0}
            onClick={() => onAddToCart?.(product)}
          >
            加入购物车
          </Button>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => onViewDetail?.(product)}
          />
        </Space>
      </div>
    </Card>
  );
}
