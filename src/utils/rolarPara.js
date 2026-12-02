import { obterLenis } from '../hooks/useLenis';

/** Rola suavemente até um seletor (#id), compensando o cabeçalho fixo. */
export function rolarPara(seletor) {
  const alvo = document.querySelector(seletor);
  if (!alvo) return;
  const lenis = obterLenis();
  if (lenis) lenis.scrollTo(alvo, { offset: -72 });
  else alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
