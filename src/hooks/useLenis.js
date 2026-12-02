import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../utils/gsap';

let instancia = null;
/** Acesso à instância global (para rolar até âncoras). */
export const obterLenis = () => instancia;

/** Rolagem suave sincronizada com o ScrollTrigger. Desligada com movimento reduzido. */
export function useLenis(ativo) {
  useEffect(() => {
    if (!ativo) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    instancia = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instancia = null;
    };
  }, [ativo]);
}
