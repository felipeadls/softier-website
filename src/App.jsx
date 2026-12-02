import Cabecalho from './componentes/Cabecalho/Cabecalho';
import Hero from './componentes/Hero/Hero';
import FaixaTecnologias from './componentes/FaixaTecnologias/FaixaTecnologias';
import Servicos from './componentes/Servicos/Servicos';
import Processo from './componentes/Processo/Processo';
import Portfolio from './componentes/Portfolio/Portfolio';
import Diferenciais from './componentes/Diferenciais/Diferenciais';
import Orcamento from './componentes/Orcamento/Orcamento';
import Rodape from './componentes/Rodape/Rodape';
import WhatsAppFlutuante from './componentes/WhatsAppFlutuante/WhatsAppFlutuante';
import Cursor from './componentes/Cursor/Cursor';
import { useLenis } from './hooks/useLenis';
import { usePrefereMovimentoReduzido } from './hooks/useMidia';

export default function App() {
  const reduzido = usePrefereMovimentoReduzido();
  useLenis(!reduzido);

  return (
    <>
      <a className="pular-conteudo" href="#servicos">Pular para o conteúdo</a>
      <Cursor />
      <Cabecalho />
      <main>
        <Hero />
        <FaixaTecnologias />
        <Servicos />
        <Processo />
        <Portfolio />
        <Diferenciais />
        <Orcamento />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
