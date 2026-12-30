import { useEffect } from 'react';

/**
 * Updates document title and meta description cleanly per route
 * without adding extra third-party head-management dependencies.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const baseTitle = 'H.M.A. Inter College, Harraiya, Basti';
    document.title = title ? `${title} | ${baseTitle}` : `${baseTitle} | Official Website`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
