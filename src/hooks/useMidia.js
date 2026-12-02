import { useEffect, useState } from 'react';

/** Retorna true enquanto a media query casar. */
export function useMidia(query) {
  const [casa, setCasa] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const aoMudar = () => setCasa(mql.matches);
    aoMudar();
    mql.addEventListener('change', aoMudar);
    return () => mql.removeEventListener('change', aoMudar);
  }, [query]);
  return casa;
}

export const usePrefereMovimentoReduzido = () => useMidia('(prefers-reduced-motion: reduce)');
export const usePonteiroFino = () => useMidia('(hover: hover) and (pointer: fine)');
