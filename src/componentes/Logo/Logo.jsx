import { PATH_FOLHA } from '../../dados/marca';
import './Logo.css';

/**
 * Logo da Softier.
 * @param {'clara'|'escura'} variante clara = para fundo escuro; escura = para fundo claro
 * @param {boolean} somenteSimbolo mostra só o "S"
 * @param {boolean} comTagline mostra "TECHNOLOGY, SIMPLIFIED."
 */
export default function Logo({ variante = 'clara', somenteSimbolo = false, comTagline = false, className = '' }) {
  return (
    <span className={`logo logo--${variante} ${className}`}>
      <svg className="logo__simbolo" viewBox="0 0 100 100" aria-hidden="true">
        <path className="logo__folha logo__folha--topo" d={PATH_FOLHA} />
        <path className="logo__folha logo__folha--base" d={PATH_FOLHA} transform="rotate(180 50 50)" />
      </svg>
      {somenteSimbolo ? (
        <span className="sr-only">Softier</span>
      ) : (
        <span className="logo__texto">
          <span className="logo__nome">
            softier<span className="logo__ponto">.</span>
          </span>
          {comTagline && <span className="logo__tagline">Technology, simplified.</span>}
        </span>
      )}
    </span>
  );
}
