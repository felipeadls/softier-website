import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../utils/gsap';
import { usePrefereMovimentoReduzido } from '../../hooks/useMidia';

/**
 * Revela o conteúdo ao entrar na tela.
 * Filhos com o atributo `data-revelar` entram em sequência; sem eles, o bloco inteiro entra.
 */
export default function Revelar({ as: Tag = 'div', atraso = 0, y = 28, children, ...resto }) {
  const ref = useRef(null);
  const reduzido = usePrefereMovimentoReduzido();

  useLayoutEffect(() => {
    if (reduzido) return undefined;
    const ctx = gsap.context(() => {
      const itens = ref.current.querySelectorAll('[data-revelar]');
      gsap.from(itens.length ? itens : ref.current, {
        opacity: 0,
        y,
        duration: 0.9,
        delay: atraso,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduzido, atraso, y]);

  return (
    <Tag ref={ref} {...resto}>
      {children}
    </Tag>
  );
}
