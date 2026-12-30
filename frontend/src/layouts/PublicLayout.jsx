import { useLocation } from 'react-router-dom';
import SiteLayout from './SiteLayout.jsx';

export default function PublicLayout() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return <SiteLayout mainClassName={isLandingPage ? 'py-6 sm:py-8 lg:py-10' : 'py-4 sm:py-6 lg:py-7'} />;
}
