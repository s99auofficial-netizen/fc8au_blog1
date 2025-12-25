import { RouteObject } from 'react-router-dom';
import HomePage from '../pages/home/page';
import PokiesPage from '../pages/pokies/page';
import SupportPage from '../pages/support/page';
import HelpPage from '../pages/help/page';
import NotFound from '../pages/NotFound';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/pokies',
    element: <PokiesPage />,
  },
  {
    path: '/support',
    element: <SupportPage />,
  },
  {
    path: '/help',
    element: <HelpPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;