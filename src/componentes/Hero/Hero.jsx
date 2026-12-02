import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import BotaoMagnetico from '../BotaoMagnetico/BotaoMagnetico';
import Icone from '../Icone/Icone';
import SimboloS3DSvg from '../SimboloS3DSvg/SimboloS3DSvg';
import { contato } from '../../dados/contato';
import { linkWhatsApp } from '../../utils/whatsapp';
import { rolarPara } from '../../utils/rolarPara';
import { gsap } from '../../utils/gsap';
import { usePrefereMovimentoReduzido } from '../../hooks/useMidia';
import { suportaWebGL } from '../../utils/webgl';
import './Hero.css';

// A cena 3D (three.js) só é baixada depois do resto da página.
const CenaS3D = lazy(() => import('../CenaS3D/CenaS3D'));

const TITULO = ['Tecnologia', 'sob', 'medida,', 'sem', 'complicação.'];

export default function Hero() {
  const ref = useRef(null);
  const reduzido = usePrefereMovimentoReduzido();
  const temWebGL = suportaWebGL();

  // Entrada: palavras sobem em sequência, depois o resto.
  useLayoutEffect(() => {
    if (reduzido) return undefined;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero__palavra-interna', { yPercent: 110, duration: 1.1, stagger: 0.07, delay: 0.15 })
        .from('[data-hero-entrar]', { opacity: 0, y: 20, duration: 0.9, stagger: 0.08 }, '-=0.7')
        .from('.hero__visual', { opacity: 0, scale: 0.92, duration: 1.4 }, 0.2);
    }, ref);
    return () => ctx.revert();
  }, [reduzido]);

  // Luz ambiente que segue o mouse.
  const aoMover = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section id="inicio" ref={ref} className="hero" onPointerMove={aoMover}>
      <div className="hero__luz" aria-hidden="true" />
      <div className="hero__grade" aria-hidden="true" />

      <div className="hero__conteudo container">
        <div className="hero__texto">
          <p className="hero__selo" data-hero-entrar>
            <span className="hero__selo-ponto" /> Software sob demanda
          </p>

          <h1 className="hero__titulo">
            {TITULO.map((p, i) => (
              <span key={i} className="hero__palavra">
                <span className={`hero__palavra-interna ${i >= 3 ? 'hero__palavra--suave' : ''}`}>{p}</span>
              </span>
            ))}
          </h1>

          <p className="hero__subtitulo" data-hero-entrar>
            Sites, aplicativos, automações, inteligência artificial e sistemas feitos para o seu negócio.
            Você traz o problema, a Softier entrega a solução.
          </p>

          <div className="hero__acoes" data-hero-entrar>
            <BotaoMagnetico href="#orcamento" onClick={(e) => { e.preventDefault(); rolarPara('#orcamento'); }}>
              Solicitar orçamento <Icone nome="ArrowRight" tamanho={18} />
            </BotaoMagnetico>
            <BotaoMagnetico variante="secundario" href={linkWhatsApp(contato.whatsapp, contato.mensagemPadrao)}>
              Chamar no WhatsApp <Icone nome="ArrowUpRight" tamanho={18} />
            </BotaoMagnetico>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          {temWebGL ? (
            <Suspense fallback={<SimboloS3DSvg className="hero__fallback" />}>
              <CenaS3D />
            </Suspense>
          ) : (
            <SimboloS3DSvg className="hero__fallback" />
          )}
        </div>
      </div>

      <div className="hero__rodape container" data-hero-entrar>
        <span>Role para explorar</span>
        <span className="hero__rolar" aria-hidden="true"><span /></span>
      </div>
    </section>
  );
}
