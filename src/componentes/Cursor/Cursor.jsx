import { useEffect, useRef } from 'react';
import { usePonteiroFino, usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import './Cursor.css';

const SELETOR_INTERATIVO = 'a, button, [data-cursor], input, textarea, select, label';

/**
 * Cursor customizado: ponto que segue o mouse + anel com atraso.
 * Elementos com `data-cursor="Texto"` mostram um rótulo dentro do anel.
 * Só aparece com mouse/trackpad e sem preferência por movimento reduzido.
 */
export default function Cursor() {
  const fino = usePonteiroFino();
  const reduzido = usePrefereMovimentoReduzido();
  const pontoRef = useRef(null);
  const anelRef = useRef(null);
  const rotuloRef = useRef(null);
  const ativo = fino && !reduzido;

  useEffect(() => {
    if (!ativo) return undefined;
    document.documentElement.classList.add('tem-cursor');
    const alvo = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const anel = { ...alvo };
    let frame;

    const mover = (e) => {
      if (!pontoRef.current || !anelRef.current) return;
      alvo.x = e.clientX;
      alvo.y = e.clientY;
      pontoRef.current.style.transform = `translate3d(${alvo.x}px, ${alvo.y}px, 0)`;
      const el = e.target.closest?.(SELETOR_INTERATIVO);
      const texto = el?.dataset?.cursor || '';
      rotuloRef.current.textContent = texto;
      anelRef.current.classList.toggle('cursor__anel--ativo', Boolean(el));
      anelRef.current.classList.toggle('cursor__anel--rotulo', Boolean(texto));
      anelRef.current.classList.remove('cursor--oculto');
    };
    const ocultar = () => anelRef.current?.classList.add('cursor--oculto');

    const loop = () => {
      if (!anelRef.current) return; // componente já desmontado
      anel.x += (alvo.x - anel.x) * 0.16;
      anel.y += (alvo.y - anel.y) * 0.16;
      anelRef.current.style.transform = `translate3d(${anel.x}px, ${anel.y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('pointermove', mover);
    document.documentElement.addEventListener('mouseleave', ocultar);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', mover);
      document.documentElement.removeEventListener('mouseleave', ocultar);
      document.documentElement.classList.remove('tem-cursor');
    };
  }, [ativo]);

  if (!ativo) return null;
  return (
    <div className="cursor" aria-hidden="true">
      <div ref={anelRef} className="cursor__anel">
        <span ref={rotuloRef} className="cursor__rotulo" />
      </div>
      <div ref={pontoRef} className="cursor__ponto" />
    </div>
  );
}
