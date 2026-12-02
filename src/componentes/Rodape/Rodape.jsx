import Logo from '../Logo/Logo';
import Icone from '../Icone/Icone';
import { contato } from '../../dados/contato';
import { linkWhatsApp } from '../../utils/whatsapp';
import './Rodape.css';

export default function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape__topo">
          <Logo comTagline className="rodape__logo" />
          <ul className="rodape__links">
            <li><a href={linkWhatsApp(contato.whatsapp, contato.mensagemPadrao)} target="_blank" rel="noopener noreferrer"><Icone nome="MessageCircle" tamanho={18} /> {contato.whatsappExibicao}</a></li>
            <li><a href={`mailto:${contato.email}`}><Icone nome="Mail" tamanho={18} /> {contato.email}</a></li>
            {contato.instagram && (
              <li><a href={contato.instagram} target="_blank" rel="noopener noreferrer">Instagram <Icone nome="ArrowUpRight" tamanho={16} /></a></li>
            )}
            {contato.linkedin && (
              <li><a href={contato.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icone nome="ArrowUpRight" tamanho={16} /></a></li>
            )}
          </ul>
        </div>
        <div className="rodape__base">
          <span>© {ano} Softier. Todos os direitos reservados.</span>
          <span>Software sob demanda</span>
        </div>
      </div>
    </footer>
  );
}
