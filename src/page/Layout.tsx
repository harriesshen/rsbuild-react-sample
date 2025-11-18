import { RouteLink } from '@/components/Link';
import { routes, type RouteType } from '@/router';
import { useCartStore } from '@/store/cartStore';
import { Link, Outlet } from 'react-router';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useTranslation } from 'react-i18next';
const Layout = () => {
  const { t } = useTranslation(['common']);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="text-center p-4 bg-gray-100 text-gray-600">
        {t('common:footer.copyright')}
      </footer>
    </div>
  );
};

export default Layout;

const HeaderLink = () => {
  return routes.map((route: RouteType) => (
    <RouteLink name={route.name} to={route.path} key={route.name} />
  ));
};

const Header = () => {
  const items = useCartStore(state => state.items);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 flex justify-between items-center h-16">
        <div className="flex flex-row gap-3">
          <Link to="/" className="text-2xl font-bold text-blue-600 p-2">
            LOGO
          </Link>
          <HeaderLink />
        </div>

        <Link to="/cart" className="relative p-2">
          <ShoppingCartIcon className="h-6 w-6 text-gray-700" />
          {itemCount > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
};
