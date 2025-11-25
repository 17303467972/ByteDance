import { Skeleton, Card, Space } from 'antd';

interface ProductSkeletonProps {
  count?: number;
}

export default function ProductSkeleton({ count = 12 }: ProductSkeletonProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="h-full">
          <Skeleton.Image active className="w-full h-48" />
          <Space direction="vertical" className="w-full mt-4">
            <Skeleton active paragraph={{ rows: 2 }} />
            <Skeleton.Button active block />
          </Space>
        </Card>
      ))}
    </div>
  );
}
