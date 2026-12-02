import Revelar from '../Revelar/Revelar';
import Icone from '../Icone/Icone';
import { servicos } from '../../dados/servicos';
import './Servicos.css';

/** Atualiza a posição da luz do cartão sob o mouse. */
function moverLuz(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
}

export default function Servicos() {
  return (
    <section id="servicos" className="servicos secao tema-claro">
      <div className="container">
        <Revelar className="servicos__topo">
          <p className="rotulo-secao" data-revelar>O que fazemos</p>
          <h2 className="titulo-secao" data-revelar>
            Se é tecnologia, <em>a gente resolve.</em>
          </h2>
          <p className="servicos__intro" data-revelar>
            Não somos só uma agência de sites nem só de automação. A Softier constrói o software que o seu
            negócio precisa, do jeito que ele funciona.
          </p>
        </Revelar>

        <Revelar as="ul" className="servicos__grade">
          {servicos.map((s, i) => (
            <li key={s.titulo} className="servicos__cartao" data-revelar onPointerMove={moverLuz}>
              <span className="servicos__numero">{String(i + 1).padStart(2, '0')}</span>
              <span className="servicos__icone"><Icone nome={s.icone} tamanho={24} /></span>
              <h3 className="servicos__titulo">{s.titulo}</h3>
              <p className="servicos__descricao">{s.descricao}</p>
            </li>
          ))}
        </Revelar>
      </div>
    </section>
  );
}
