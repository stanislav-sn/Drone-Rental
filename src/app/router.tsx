import { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const Home = lazy(() => import('../pages/HomePage'));

const router = createBrowserRouter([{ path: '/', element: <Home /> }]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
