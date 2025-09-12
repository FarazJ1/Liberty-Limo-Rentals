import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
}

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Don't show breadcrumbs on home page
  if (location.pathname === '/') return null;

  const getBreadcrumbLabel = (path: string): string => {
    const labels: { [key: string]: string } = {
      'fleet': 'Our Fleet',
      'services': 'Services',
      'deals': 'Special Deals',
      'about': 'About Us',
      'contact': 'Contact',
      'blog': 'Blog',
      'quote': 'Get Quote',
      'privacy': 'Privacy Policy',
      'terms': 'Terms of Service'
    };
    return labels[path] || path.charAt(0).toUpperCase() + path.slice(1);
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', path: '/' },
    ...pathnames.map((path, index) => ({
      label: getBreadcrumbLabel(path),
      path: `/${pathnames.slice(0, index + 1).join('/')}`
    }))
  ];

  return (
    <nav className="bg-gray-800 py-3 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((breadcrumb, index) => (
            <React.Fragment key={breadcrumb.path}>
              {index === 0 ? (
                <Link
                  to={breadcrumb.path}
                  className="flex items-center space-x-1 text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <Home className="w-4 h-4" />
                  <span>{breadcrumb.label}</span>
                </Link>
              ) : index === breadcrumbs.length - 1 ? (
                <span className="text-gray-300 font-medium">{breadcrumb.label}</span>
              ) : (
                <Link
                  to={breadcrumb.path}
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  {breadcrumb.label}
                </Link>
              )}
              
              {index < breadcrumbs.length - 1 && (
                <ChevronRight className="w-4 h-4 text-gray-500" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Breadcrumbs;