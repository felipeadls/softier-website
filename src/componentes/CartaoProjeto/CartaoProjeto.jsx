import { useRef } from 'react';
import Icone from '../Icone/Icone';
import { PATH_FOLHA } from '../../dados/marca';
import { usePonteiroFino, usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import './CartaoProjeto.css';

const INCLINACAO_MAX = 8; // graus

/** Cartão de projeto com inclinação 3D e reflexo que seguem o mouse. */
export default function CartaoProjeto({ projeto, indice }) {
  const ref = useRef(null);
  // Hooks sempre chamados (nunca dentro de && / ?:), senão o React quebra ao mudar de dispositivo.
  const fino = usePonteiroFino();
  const reduzido = usePrefereMovimentoReduzido();
  const ativo = fino && !reduzido;
  const { titulo, categoria, descricao, tecnologias, imagem, link } = projeto;

  const mover = (e) => {
    if (!ativo) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--rx', `${(0.5 - py) * INCLINACAO_MAX}deg`);
    ref.current.style.setProperty('--ry', `${(px - 0.5) * INCLINACAO_MAX}deg`);
    ref.current.style.setProperty('--gx', `${px * 100}%`);
    ref.current.style.setProperty('--gy', `${py * 100}%`);
  };
  const soltar = () => {
    ref.current.style.setProperty('--rx', '0deg');
    ref.current.style.setProperty('--ry', '0deg');
  };

  const Tag = link ? 'a' : 'article';
  const propsLink = link ? { href: link, target: '_blank', rel: 'noopener noreferrer', 'data-cursor': 'Ver' } : {};

  return (
    <Tag ref={ref} className="projeto" onPointerMove={mover} onPointerLeave={soltar} {...propsLink}>
      <div className="projeto__capa">
        {imagem ? (
          <img src={imagem} alt={`Tela do projeto ${titulo}`} loading="lazy" />
        ) : (
          <div className="projeto__capa-padrao" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <path d={PATH_FOLHA} />
              <path d={PATH_FOLHA} transform="rotate(180 50 50)" />
            </svg>
            <span>{String(indice + 1).padStart(2, '0')}</span>
          </div>
        )}
        <span className="projeto__reflexo" aria-hidden="true" />
      </div>

      <div className="projeto__info">
        <div className="projeto__cabeca">
          <span className="projeto__categoria">{categoria}</span>
          {link && <Icone nome="ArrowUpRight" tamanho={20} className="projeto__seta" />}
        </div>
        <h3 className="projeto__titulo">{titulo}</h3>
        <p className="projeto__descricao">{descricao}</p>
        {tecnologias.length > 0 && (
          <ul className="projeto__tags" aria-label="Tecnologias">
            {tecnologias.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
      </div>
    </Tag>
  );
}
