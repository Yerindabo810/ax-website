import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { usePage } from '@inertiajs/react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SharedPageProps {
  basePath?: string;
  currentPath?: string;
  seo?: {
    title?: string;
    description?: string;
    canonical?: string;
    ogImage?: string;
    ogType?: string;
    includeAdsense?: boolean;
    includeTurnstile?: boolean;
  };
  [key: string]: unknown;
}

export function useRoutes() {
  const { props } = usePage<SharedPageProps>();
  const basePath = (props.basePath || '').replace(/\/$/, '');
  const currentPath = props.currentPath || '/';

  const routeUrl = (path: string): string => {
    if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
      return path;
    }
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (clean === '/') {
      return basePath === '' ? '/' : `${basePath}/`;
    }
    return `${basePath}${clean}`;
  };

  const assetUrl = (path: string): string => {
    if (/^(https?:|data:|\/\/)/i.test(path)) {
      return path;
    }
    const clean = path.startsWith('/') ? path : `/${path}`;
    return `${basePath}${clean}`;
  };

  return { basePath, currentPath, routeUrl, assetUrl };
}
