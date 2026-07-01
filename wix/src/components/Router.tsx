import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';
import HomePage from '@/components/pages/HomePage';
import ProductPage from '@/components/pages/ProductPage';
import TechSpecsPage from '@/components/pages/TechSpecsPage';
import MembershipPage from '@/components/pages/MembershipPage';
import CustomizePage from '@/components/pages/CustomizePage';
import PrivacyPage from '@/components/pages/PrivacyPage';

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        routeMetadata: {
          pageIdentifier: 'home',
        },
      },
      {
        path: "product",
        element: <ProductPage />,
        routeMetadata: {
          pageIdentifier: 'product',
        },
      },
      {
        path: "tech-specs",
        element: <TechSpecsPage />,
        routeMetadata: {
          pageIdentifier: 'tech-specs',
        },
      },
      {
        path: "membership",
        element: <MembershipPage />,
        routeMetadata: {
          pageIdentifier: 'membership',
        },
      },
      {
        path: "customize",
        element: <CustomizePage />,
        routeMetadata: {
          pageIdentifier: 'customize',
        },
      },
      {
        path: "privacy",
        element: <PrivacyPage />,
        routeMetadata: {
          pageIdentifier: 'privacy',
        },
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
], {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
