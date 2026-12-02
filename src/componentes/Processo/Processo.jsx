import { useLayoutEffect, useRef } from 'react';
import Revelar from '../Revelar/Revelar';
import { processo } from '../../dados/processo';
import { gsap } from '../../utils/gsap';
import { usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import './Processo.css';

export default function Processo() {
  const listaRef = useRef(null);
  const reduzido = usePrefereMovimentoReduzido();

  // A linha vertical se preenche conforme a rolagem; cada etapa "acende" ao ser alcançada.
  useLayoutEffect(() => {
    if (reduzido) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.processo__progresso', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: listaRef.current, start: 'top 65%', end: 'bottom 65%', scrub: 0.6 },
      });
      gsap.utils.toArray('.processo__etapa').forEach((etapa) => {
        gsap.to(etapa, {
          scrollTrigger: {
            trigger: etapa,
            start: 'top 65%',
            toggleClass: { targets: etapa, className: 'processo__etapa--ativa' },
          },
        });
      });
    }, listaRef);
    return () => ctx.revert();
  }, [reduzido]);

  return (
    <section id="processo" className="processo secao">
      <div className="processo__grade container">
        <Revelar className="processo__topo">
          <p className="rotulo-secao" data-revelar>Como trabalhamos</p>
          <h2 className="titulo-secao" data-revelar>
            Simples do começo <em>ao fim.</em>
          </h2>
          <p className="processo__intro" data-revelar>
            Um processo claro, com você por dentro de cada etapa. Sem surpresas no prazo nem na conta.
          </p>
        </Revelar>

        <div ref={listaRef} className={`processo__lista ${reduzido ? 'processo__lista--estatica' : ''}`}>
          <span className="processo__trilho" aria-hidden="true">
            <span className="processo__progresso" />
          </span>
          <ol className="processo__etapas">
          {processo.map((p, i) => (
            <li key={p.titulo} className="processo__etapa">
              <span className="processo__marcador" aria-hidden="true" />
              <span className="processo__passo">Etapa {String(i + 1).padStart(2, '0')}</span>
              <h3 className="processo__titulo">{p.titulo}</h3>
              <p className="processo__descricao">{p.descricao}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
