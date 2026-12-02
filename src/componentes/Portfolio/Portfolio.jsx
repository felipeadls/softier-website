import Revelar from '../Revelar/Revelar';
import CartaoProjeto from '../CartaoProjeto/CartaoProjeto';
import { projetos } from '../../dados/projetos';
import './Portfolio.css';

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio secao">
      <div className="container">
        <Revelar className="portfolio__topo">
          <p className="rotulo-secao" data-revelar>Portfólio</p>
          <h2 className="titulo-secao" data-revelar>
            Projetos que já <em>saíram do papel.</em>
          </h2>
        </Revelar>

        <Revelar as="ul" className="portfolio__grade" y={60}>
          {projetos.map((p, i) => (
            <li key={p.titulo} data-revelar className="portfolio__item">
              <CartaoProjeto projeto={p} indice={i} />
            </li>
          ))}
        </Revelar>
      </div>
    </section>
  );
}
