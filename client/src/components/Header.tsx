import { Layout, Input, Badge, Button, Drawer, Space } from 'antd';
import { ShoppingCartOutlined, MenuOutlined } from '@ant-design/icons';
import { Link } from 'wouter';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useState } from 'react';
import Cart from './Cart';
import type { FC } from 'react';
import { APP_LOGO, APP_TITLE } from '@/const';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  onSearch?: (keyword: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const cartTotalQuantity = useSelector((state: RootState) => state.cart.totalQuantity);
  const [cartVisible, setCartVisible] = useState(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (value: string) => {
    setSearchValue(value);
    onSearch?.(value);
  };

  return (
    <>
      <AntHeader className="bg-white shadow-sm sticky top-0 z-40 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 no-underline">
              <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />
              <span className="font-bold text-lg hidden sm:inline text-gray-900">{APP_TITLE}</span>
            </a>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 mx-8 max-w-md">
            <Space.Compact className="w-full">
              <Input
                placeholder="搜索商品..."
                allowClear
                value={searchValue}
                onChange={(e) => handleSearch(e.target.value)}
                onPressEnter={() => handleSearch(searchValue)}
                size="large"
                className="rounded-l-lg"
              />
              <Button
                type="primary"
                onClick={() => handleSearch(searchValue)}
                size="large"
                className="rounded-r-lg"
              >
                搜索
              </Button>
            </Space.Compact>
          </div>

          {/* Right Actions */}
          <div className="bg-white flex items-center gap-4">
            {/* Cart Button */}
            <Button
              type="text"
              icon={
                <Badge count={cartTotalQuantity} offset={[-5, 5]}>
                  <ShoppingCartOutlined className="text-xl text-white" />
                </Badge>
              }
              onClick={() => setCartVisible(true)}
              className="hidden sm:inline-flex"
            />

            {/* Mobile Menu Button */}
            <Button
              type="text"
              icon={<MenuOutlined className="text-xl text-white" />}
              onClick={() => setMobileMenuVisible(true)}
              className="md:hidden"
            />
          </div>
        </div>
      </AntHeader>

      {/* Mobile Search */}
      <div className="md:hidden bg-white px-4 py-2 border-b">
        <Space.Compact className="w-full">
          <Input
            placeholder="搜索商品..."
            allowClear
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            onPressEnter={() => handleSearch(searchValue)}
            size="small"
          />
          <Button
            type="primary"
            onClick={() => handleSearch(searchValue)}
            size="small"
          >
            搜索
          </Button>
        </Space.Compact>
      </div>

      {/* Cart Drawer */}
      <Drawer
        title="购物车"
        placement="right"
        onClose={() => setCartVisible(false)}
        open={cartVisible}
        width={400}
        className="max-w-full"
      >
        <Cart />
      </Drawer>

      {/* Mobile Menu Drawer */}
      <Drawer
        title="菜单"
        placement="left"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
      >
        <div className="space-y-4">
          <Button
            type="primary"
            block
            onClick={() => {
              setCartVisible(true);
              setMobileMenuVisible(false);
            }}
          >
            购物车 ({cartTotalQuantity})
          </Button>
        </div>
      </Drawer>
    </>
  );
}
