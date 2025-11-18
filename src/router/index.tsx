import Layout from '@/page/Layout';
import Fallback from '@/components/Fallback';
import { createBrowserRouter } from 'react-router';
import { QueryClient } from '@tanstack/react-query';
import { getProductById, getProducts } from '@/APIs';
import { Error } from '@/page/Error';

export interface RouteType {
  path: string;
  name: string;
}

const queryClient = new QueryClient();
// 1. 建立一個可複用的 loader，因為多個路由都會用到
const productDetailLoader = async ({ params }: any) => {
  const { id } = params;

  // 需求 2：如果沒有 id (例如 /product/)
  if (!id) {
    // 拋出一個 400 錯誤，會被 errorElement 捕捉
    throw new Response('Bad Request', {
      status: 400,
      statusText: 'No ID provided',
    });
  }

  try {
    // 需求 1：利用 id 來獲取資訊
    const product = await getProductById(id);
    return product;
  } catch (error) {
    // 需求 2：如果 API 找不到資料 (假設 getProductById 失敗時會 throw)
    // 拋出一個 404 錯誤，會被 errorElement 捕捉
    throw new Response('Not Found', {
      status: 404,
      statusText: 'Product not found',
    });
  }
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    HydrateFallback: () => <Fallback />,
    // errorElement: <RouteErrorElement />,
    ErrorBoundary: () => <Error />,
    children: [
      {
        index: true,
        lazy: () => import('@/page/Home'),
        // Component: Home,
        loader: () =>
          queryClient.ensureQueryData({
            queryKey: ['products'],
            queryFn: getProducts,
          }),
      },
      {
        path: 'product/:id', // 2. "新增" 模式的路由
        lazy: () => import('@/page/ProductDetail'),
        loader: productDetailLoader, // 重複使用 loader
      },
      {
        path: 'product/:id/edit/:cartItemId', // 3. "編輯" 模式的新路由
        lazy: () => import('@/page/ProductDetail'), // <-- 重複使用同一個元件
        loader: productDetailLoader, // 重複使用 loader
      },
      {
        path: 'cart',
        lazy: () => import('@/page/CartPage'), // 懶加載 CartPage
        // 購物車頁面不需要 loader，因為 Zustand 是純客戶端狀態
      },
      {
        path: 'checkout', // <-- ★ 新增結帳頁路由
        lazy: () => import('@/page/Checkout'),
      },
      {
        path: 'about',
        lazy: () => import('@/page/About'),
        // Component: About,
      },
      {
        path: '*',
        lazy: () => import('@/page/NotFound'),
      },
    ],
  },
]);

export const routes: RouteType[] = [
  { path: '/', name: 'Home' },
  { path: 'about', name: 'About' },
];

export default router;
