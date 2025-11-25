import Mock from 'mockjs';
import { Product } from '@/store/slices/productSlice';

// 商品分类
const categories = ['电子产品', '服装鞋帽', '食品饮料', '家居用品', '美妆护肤', '运动户外'];

// 商品标签
const tags = ['热销', '新品', '限时优惠', '包邮', '正品保证', '7天无理由退货'];

// 规格配置
const specsConfig = [
  {
    name: '颜色',
    values: ['黑色', '白色', '银色', '金色', '蓝色', '红色'],
  },
  {
    name: '尺寸',
    values: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    name: '版本',
    values: ['标准版', '专业版', '企业版'],
  },
];

// 真实商品图片列表
const productImages = [
  '/product-1.jpg', // 智能手机
  '/product-2.jpg', // 无线耳机
  '/product-3.jpg', // 智能手表
  '/product-4.jpg', // 移动电源
  '/product-5.jpg', // 键盘鼠标
];

// 生成商品数据
export const generateProducts = (count: number = 100): Product[] => {
  const products: Product[] = [];

  for (let i = 1; i <= count; i++) {
    const basePrice = Mock.Random.integer(99, 9999);
    const product: Product = {
      id: `product-${i}`,
      name: Mock.Random.title(3, 8),
      price: basePrice,
      originalPrice: basePrice + Mock.Random.integer(50, 500),
      category: Mock.Random.pick(categories),
      image: productImages[i % productImages.length],
      rating: Mock.Random.float(3.8, 5, 1, 1),
      reviews: Mock.Random.integer(10, 5000),
      sales: Mock.Random.integer(100, 50000),
      stock: Mock.Random.integer(10, 1000),
      description: Mock.Random.sentence(10, 20),
      specs: [
        {
          name: '颜色',
          values: Mock.Random.shuffle(specsConfig[0].values).slice(0, Mock.Random.integer(2, 4)),
        },
        {
          name: '尺寸',
          values: Mock.Random.shuffle(specsConfig[1].values).slice(0, Mock.Random.integer(2, 4)),
        },
      ],
      tags: Mock.Random.shuffle(tags).slice(0, Mock.Random.integer(1, 2)),
    };
    products.push(product);
  }

  return products;
};

// 初始化 Mock 数据
let allProducts: Product[] = [];

export const initMockData = () => {
  if (allProducts.length === 0) {
    allProducts = generateProducts(200);
  }
};

// 获取分类列表
export const getCategories = (): string[] => {
  return categories;
};

// 获取商品列表（支持筛选、排序、分页）
export const getProducts = (options: {
  page: number;
  pageSize: number;
  category?: string;
  priceMin?: number;
  priceMax?: number;
  sortBy?: 'relevance' | 'price-asc' | 'price-desc' | 'sales' | 'rating';
  keyword?: string;
}): { items: Product[]; total: number } => {
  initMockData();

  let filtered = [...allProducts];

  // 按关键词筛选
  if (options.keyword) {
    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(options.keyword!.toLowerCase()) ||
      p.description.toLowerCase().includes(options.keyword!.toLowerCase())
    );
  }

  // 按分类筛选
  if (options.category) {
    filtered = filtered.filter((p) => p.category === options.category);
  }

  // 按价格范围筛选
  if (options.priceMin !== undefined) {
    filtered = filtered.filter((p) => p.price >= options.priceMin!);
  }
  if (options.priceMax !== undefined) {
    filtered = filtered.filter((p) => p.price <= options.priceMax!);
  }

  // 排序
  switch (options.sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'sales':
      filtered.sort((a, b) => b.sales - a.sales);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'relevance':
    default:
      // 保持原顺序或按相关性排序
      break;
  }

  // 分页
  const total = filtered.length;
  const start = (options.page - 1) * options.pageSize;
  const end = start + options.pageSize;
  const items = filtered.slice(start, end);

  return { items, total };
};

// 获取单个商品详情
export const getProductDetail = (productId: string): Product | null => {
  initMockData();
  return allProducts.find((p) => p.id === productId) || null;
};

// 获取推荐商品
export const getRecommendedProducts = (count: number = 6): Product[] => {
  initMockData();
  const shuffled = [...allProducts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
