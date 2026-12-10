import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/Toasts';
import { HomePage } from '@/pages/HomePage';
import { CatalogPage } from '@/pages/CatalogPage';
import { ProductPage } from '@/pages/ProductPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import {
  AccountPage,
  AccountOrdersPage,
  AccountSettingsPage,
  AccountWishlistPage,
} from '@/pages/AccountPage';
import { SellerPage } from '@/pages/SellerPage';
import { RouterProvider, parseProductPath, useRouter } from '@/router';
import { StoreProvider } from '@/store/StoreContext';
import { LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage, EmailVerificationPage } from '@/pages/AuthPages';
import { OrdersPage, OrderDetailPage, CourierPage } from '@/pages/OrdersPages';

function Routes() {
  const { path } = useRouter();
  const base = path.split('?')[0];

  if (base === '/') return <HomePage />;
  if (base === '/produtos') return <CatalogPage query="" />;
  if (base === '/carrinho') return <CartPage />;
  if (base === '/checkout') return <CheckoutPage />;
  if (base === '/conta') return <AccountPage />;
  if (base === '/conta/encomendas') return <AccountOrdersPage />;
  if (base === '/conta/favoritos') return <AccountWishlistPage />;
  if (base === '/conta/definicoes') return <AccountSettingsPage />;
  if (base === '/vendedor') return <SellerPage />;
  if (base === '/login') return <LoginPage />;
  if (base === '/registo') return <RegisterPage />;
  if (base === '/recuperar-password') return <ForgotPasswordPage />;
  if (base === '/redefinir-password') return <ResetPasswordPage />;
  if (base === '/verificar-email') return <EmailVerificationPage />;
  if (base === '/encomendas') return <OrdersPage />;
  if (base === '/entregador') return <CourierPage />;

  const productId = parseProductPath(base);
  if (productId) return <ProductPage productId={productId} />;

  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-neutral-200">404</p>
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <p className="text-neutral-500">O endereço que procuras não existe ou foi movido.</p>
      <a
        href="#/"
        className="mt-2 rounded-full bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
      >
        Voltar ao início
      </a>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <Routes />
          </main>
          <Footer />
          <ToastContainer />
        </div>
      </StoreProvider>
    </RouterProvider>
  );
}
