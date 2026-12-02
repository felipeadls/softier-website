import { useEffect, useState } from 'react';
import Logo from '../Logo/Logo';
import Icone from '../Icone/Icone';
import BotaoMagnetico from '../BotaoMagnetico/BotaoMagnetico';
import { contato } from '../../dados/contato';
import { linkWhatsApp } from '../../utils/whatsapp';
import { rolarPara } from '../../utils/rolarPara';
import './Cabecalho.css';

const LINKS = [
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'processo', rotulo: 'Como trabalhamos' },
  { id: 'portfolio', rotulo: 'Portfólio' },
  { id: 'orcamento', rotulo: 'Orçamento' },
];

export default function Cabecalho() {
  const [rolou, setRolou] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  // Fundo após rolar; esconde ao descer e reaparece ao subir.
  useEffect(() => {
    let ultimoY = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      setOculto(y > 400 && y > ultimoY);
      ultimoY = y;
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuAberto ? 'hidden' : '';
    const aoTeclar = (e) => e.key === 'Escape' && setMenuAberto(false);
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [menuAberto]);

  const irPara = (e, id) => {
    e.preventDefault();
    setMenuAberto(false);
    rolarPara(`#${id}`);
  };

  const classes = [
    'cabecalho',
    rolou && 'cabecalho--rolou',
    oculto && !menuAberto && 'cabecalho--oculto',
    menuAberto && 'cabecalho--menu-aberto',
  ].filter(Boolean).join(' ');

  return (
    <header className={classes}>
      <div className="cabecalho__barra container">
        <a href="#inicio" className="cabecalho__logo" onClick={(e) => irPara(e, 'inicio')} aria-label="Softier, voltar ao início">
          <Logo />
        </a>

        <nav className="cabecalho__nav" aria-label="Principal">
          <ul className="cabecalho__lista">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a className="cabecalho__link" href={`#${l.id}`} onClick={(e) => irPara(e, l.id)}>
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <BotaoMagnetico className="cabecalho__cta" href={linkWhatsApp(contato.whatsapp, contato.mensagemPadrao)}>
          Falar no WhatsApp
        </BotaoMagnetico>

        <button
          className="cabecalho__menu-botao"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="menu-movel"
          onClick={() => setMenuAberto((v) => !v)}
        >
          <Icone nome={menuAberto ? 'X' : 'Menu'} tamanho={24} />
        </button>
      </div>

      <div id="menu-movel" className="cabecalho__menu-movel" hidden={!menuAberto}>
        <ul>
          {LINKS.map((l, i) => (
            <li key={l.id} style={{ '--i': i }}>
              <a href={`#${l.id}`} onClick={(e) => irPara(e, l.id)}>{l.rotulo}</a>
            </li>
          ))}
        </ul>
        <BotaoMagnetico href={linkWhatsApp(contato.whatsapp, contato.mensagemPadrao)}>
          Falar no WhatsApp <Icone nome="ArrowUpRight" tamanho={18} />
        </BotaoMagnetico>
      </div>
    </header>
  );
}
