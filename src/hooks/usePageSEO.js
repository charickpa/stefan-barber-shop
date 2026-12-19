import { useEffect } from 'react';

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

/**
 * Dynamically updates document title, meta description, and robots tag per page/language.
 */
export function usePageSEO({ title, description, noIndex = false }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute(
      'content',
      noIndex ? 'noindex, nofollow' : DEFAULT_ROBOTS
    );

    return () => {
      if (noIndex && metaRobots) {
        metaRobots.setAttribute('content', DEFAULT_ROBOTS);
      }
    };
  }, [title, description, noIndex]);
}
