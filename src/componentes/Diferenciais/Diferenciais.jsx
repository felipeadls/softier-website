import { useLayoutEffect, useRef } from 'react';
import Revelar from '../Revelar/Revelar';
import { numeros, diferenciais } from '../../dados/diferenciais';
import { gsap } from '../../utils/gsap';
import { usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import './Diferenciais.css';

export default function Diferenciais() {
  const ref = useRef(null);
  const reduzido = usePrefereMovimentoReduzido();

  // Contagem dos números ao entrar na tela.
  useLayoutEffect(() => {
    if (reduzido) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.diferenciais__valor').forEach((el) => {
        const final = Number(el.dataset.valor);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: final,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reduzido]);

  return (
    <section ref={ref} className="diferenciais secao tema-claro">
      <div className="container">
        <Revelar as="ul" className="diferenciais__numeros">
          {numeros.map((n) => (
            <li key={n.rotulo} data-revelar className="diferenciais__numero">
              <span className="diferenciais__grande">
                <span className="diferenciais__valor" data-valor={n.valor}>{n.valor}</span>
                <span className="diferenciais__sufixo">{n.sufixo}</span>
              </span>
              <span className="diferenciais__rotulo">{n.rotulo}</span>
            </li>
          ))}
        </Revelar>

        <Revelar className="diferenciais__corpo">
          <div>
            <p className="rotulo-secao" data-revelar>Por que a Softier</p>
            <h2 className="titulo-secao" data-revelar>
              Simples de usar, <em>robusto para crescer.</em>
            </h2>
          </div>
          <ul className="diferenciais__lista">
            {diferenciais.map((d) => (
              <li key={d.titulo} data-revelar className="diferenciais__item">
                <h3>{d.titulo}</h3>
                <p>{d.descricao}</p>
              </li>
            ))}
          </ul>
        </Revelar>
      </div>
    </section>
  );
}
