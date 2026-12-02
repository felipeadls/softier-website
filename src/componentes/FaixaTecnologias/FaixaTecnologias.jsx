import { tecnologias } from '../../dados/tecnologias';
import './FaixaTecnologias.css';

/** Faixa infinita com as tecnologias usadas (duplicada para o loop ficar contínuo). */
export default function FaixaTecnologias() {
  const itens = [...tecnologias, ...tecnologias];
  return (
    <section className="faixa" aria-label="Tecnologias com que trabalhamos">
      <ul className="faixa__trilho">
        {itens.map((t, i) => (
          <li key={i} className="faixa__item" aria-hidden={i >= tecnologias.length}>
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
