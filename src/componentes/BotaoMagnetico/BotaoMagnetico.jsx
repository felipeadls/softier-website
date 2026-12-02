import { useRef } from 'react';
import { usePonteiroFino, usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import { gsap } from '../../utils/gsap';
import './BotaoMagnetico.css';

/**
 * Botão/link "magnético": é puxado levemente na direção do mouse.
 * @param {'primario'|'secundario'} variante
 * Com `href` vira <a> (links http abrem em nova aba); sem `href`, <button>.
 */
export default function BotaoMagnetico({ href, variante = 'primario', forca = 0.3, children, className = '', ...resto }) {
  const ref = useRef(null);
  const conteudoRef = useRef(null);
  const fino = usePonteiroFino();
  const reduzido = usePrefereMovimentoReduzido();
  const ativo = fino && !reduzido;

  const mover = (e) => {
    if (!ativo) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    gsap.to(ref.current, { x: x * forca, y: y * forca, duration: 0.4, ease: 'power3.out' });
    gsap.to(conteudoRef.current, { x: x * forca * 0.4, y: y * forca * 0.4, duration: 0.4, ease: 'power3.out' });
  };

  const soltar = () => {
    if (!ativo) return;
    gsap.to([ref.current, conteudoRef.current], { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
  };

  const Tag = href ? 'a' : 'button';
  const externo = Boolean(href && href.startsWith('http'));

  return (
    <Tag
      ref={ref}
      href={href}
      className={`botao botao--${variante} ${className}`}
      onPointerMove={mover}
      onPointerLeave={soltar}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...resto}
    >
      <span ref={conteudoRef} className="botao__conteudo">{children}</span>
    </Tag>
  );
}
