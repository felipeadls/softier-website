import { useEffect, useState } from 'react';
import Icone from '../Icone/Icone';
import { contato } from '../../dados/contato';
import { linkWhatsApp } from '../../utils/whatsapp';
import './WhatsAppFlutuante.css';

/** Atalho fixo para o WhatsApp; aparece depois que o visitante passa do topo. */
export default function WhatsAppFlutuante() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > window.innerHeight * 0.7);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <a
      className={`whatsapp-flutuante ${visivel ? 'whatsapp-flutuante--visivel' : ''}`}
      href={linkWhatsApp(contato.whatsapp, contato.mensagemPadrao)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      tabIndex={visivel ? 0 : -1}
    >
      <Icone nome="MessageCircle" tamanho={24} />
      <span className="whatsapp-flutuante__texto">Fale com a gente</span>
    </a>
  );
}
