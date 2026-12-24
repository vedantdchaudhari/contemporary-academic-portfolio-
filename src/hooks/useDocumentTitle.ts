import { useEffect } from 'react';
import { professorProfile } from '../data/professorData';

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    const base = `${professorProfile.name} | ${professorProfile.institution}`;
    document.title = pageTitle ? `${pageTitle} — ${base}` : base;
  }, [pageTitle]);
}
