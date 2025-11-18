import { Link, useLoaderData } from 'react-router';
import { type Product } from '@/APIs';
import { useTranslation } from 'react-i18next';

// 這是 ProductCard (UI 元件)
const ProductCard = ({ product }: { product: Product }) => (
  <Link
    to={`/product/${product.id}`}
    className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
  >
    <img
      src={product.image}
      alt={product.title}
      className="h-64 w-full object-contain p-4 bg-white"
    />
    <div className="p-4">
      <h3 className="text-lg font-semibold text-gray-800 truncate">
        {product.title}
      </h3>
      <p className="text-xl font-bold text-blue-600 mt-2">${product.price}</p>
    </div>
  </Link>
);

// 這是首頁 (Page 元件)
// React Router lazy 規範：必須使用 'export const Component'
export const Component = () => {
  // 從 loader 獲取已由 React Query 預先載入的資料
  const products = useLoaderData() as Product[];
  const { t } = useTranslation(['homePage']);

  return (
    <div>
      {/* 1. 橫幅 (Banner) */}
      <div className="bg-blue-600 text-white p-12 rounded-lg mb-8 text-center">
        <h1 className="text-4xl font-bold">{t('homePage:banner.title')}</h1>
        <p className="text-xl mt-2">{t('homePage:banner.subtitle')}</p>
      </div>

      {/* 2. 商品清單 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
