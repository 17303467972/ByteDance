import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { removeFromCart, updateCartItemQuantity, clearCart } from '@/store/slices/cartSlice';
import { Button, Empty, InputNumber, Space, Divider, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

export default function Cart() {
  const dispatch = useDispatch();
  const { items, totalPrice, totalQuantity } = useSelector((state: RootState) => state.cart);

  const handleRemove = (productId: string, specs: Record<string, string>) => {
    dispatch(removeFromCart({ productId, specs }));
    message.success('已从购物车移除');
  };

  const handleQuantityChange = (productId: string, specs: Record<string, string>, quantity: number) => {
    if (quantity > 0) {
      dispatch(updateCartItemQuantity({ productId, specs, quantity }));
    }
  };

  const handleClear = () => {
    dispatch(clearCart());
    message.success('购物车已清空');
  };

  if (items.length === 0) {
    return <Empty description="购物车为空" />;
  }

  return (
    <div className="space-y-4">
      {/* Cart Items */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {items.map((item, index) => (
          <div key={index} className="border rounded-lg p-3 space-y-2">
            <div className="flex gap-3">
              <img src={item.image} alt={item.productName} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <p className="font-medium text-sm line-clamp-2">{item.productName}</p>
                <p className="text-xs text-gray-500">
                  {Object.entries(item.specs)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(', ')}
                </p>
                <p className="text-sm font-bold text-blue-600">¥{item.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <InputNumber
                min={1}
                value={item.quantity}
                onChange={(value) =>
                  value && handleQuantityChange(item.productId, item.specs, value)
                }
                size="small"
              />
              <Button
                type="text"
                danger
                size="small"
                icon={<DeleteOutlined />}
                onClick={() => handleRemove(item.productId, item.specs)}
              />
            </div>
          </div>
        ))}
      </div>

      <Divider />

      {/* Summary */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>商品数量：</span>
          <span className="font-bold">{totalQuantity}</span>
        </div>
        <div className="flex justify-between text-lg">
          <span>合计：</span>
          <span className="font-bold text-blue-600">¥{totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Actions */}
      <Space className="w-full" direction="vertical">
        <Button type="primary" block size="large">
          去结算
        </Button>
        <Button block onClick={handleClear}>
          清空购物车
        </Button>
      </Space>
    </div>
  );
}
