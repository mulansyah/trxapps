import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { HomePage } from '../features/home/HomePage';
import { ShopsPage } from '../features/shops/ShopsPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { CartPage } from '../features/cart/CartPage';
import { ProductDetailPage } from '../features/product-detail/ProductDetailPage';
import { CheckoutPage } from '../features/checkout/CheckoutPage';
import { OrderDetailPage } from '../features/orders/OrderDetailPage';
import { NotFoundPage } from '../features/not-found/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/shops', element: <ShopsPage /> },
      { path: '/profile', element: <ProfilePage /> },
    ],
  },
  { path: '/cart', element: <CartPage /> },
  { path: '/products/:productId', element: <ProductDetailPage /> },
  { path: '/checkout', element: <CheckoutPage /> },
  { path: '/orders/:orderId', element: <OrderDetailPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
