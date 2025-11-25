import { Card, Checkbox, Slider, Select, Button, Space, Collapse } from 'antd';
import { ClearOutlined } from '@ant-design/icons';
import { useState } from 'react';

export interface FilterValues {
  categories: string[];
  priceRange: [number, number];
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'sales' | 'rating';
}

interface FilterPanelProps {
  categories: string[];
  onFilterChange: (filters: FilterValues) => void;
  onReset?: () => void;
}

export default function FilterPanel({ categories, onFilterChange, onReset }: FilterPanelProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<FilterValues['sortBy']>('relevance');

  const handleCategoryChange = (checkedValues: string[]) => {
    setSelectedCategories(checkedValues);
    onFilterChange({
      categories: checkedValues,
      priceRange,
      sortBy,
    });
  };

  const handlePriceChange = (value: [number, number]) => {
    setPriceRange(value);
    onFilterChange({
      categories: selectedCategories,
      priceRange: value,
      sortBy,
    });
  };

  const handleSortChange = (value: FilterValues['sortBy']) => {
    setSortBy(value);
    onFilterChange({
      categories: selectedCategories,
      priceRange,
      sortBy: value,
    });
  };

  const handleReset = () => {
    setSelectedCategories([]);
    setPriceRange([0, 10000]);
    setSortBy('relevance');
    onReset?.();
  };

  const items = [
    {
      key: '1',
      label: '分类',
      children: (
        <Checkbox.Group
          options={categories.map((cat) => ({ label: cat, value: cat }))}
          value={selectedCategories}
          onChange={handleCategoryChange}
        />
      ),
    },
    {
      key: '2',
      label: '价格范围',
      children: (
        <div className="space-y-2">
          <Slider
            range
            min={0}
            max={10000}
            step={100}
            value={priceRange}
            onChange={(value) => handlePriceChange(value as [number, number])}
            marks={{ 0: '¥0', 10000: '¥10000' }}
          />
          <div className="text-sm text-gray-600">
            ¥{priceRange[0]} - ¥{priceRange[1]}
          </div>
        </div>
      ),
    },
    {
      key: '3',
      label: '排序',
      children: (
        <Select
          value={sortBy}
          onChange={handleSortChange}
          options={[
            { label: '相关度', value: 'relevance' },
            { label: '价格从低到高', value: 'price-asc' },
            { label: '价格从高到低', value: 'price-desc' },
            { label: '销量最高', value: 'sales' },
            { label: '评分最高', value: 'rating' },
          ]}
          className="w-full"
        />
      ),
    },
  ];

  return (
    <Card className="sticky top-20 max-h-96 overflow-y-auto">
      <div className="space-y-4">
        <Collapse items={items} accordion />
        <Button
          type="primary"
          danger
          block
          icon={<ClearOutlined />}
          onClick={handleReset}
        >
          重置筛选
        </Button>
      </div>
    </Card>
  );
}
