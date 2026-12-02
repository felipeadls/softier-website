import { useState } from 'react';
import Revelar from '../Revelar/Revelar';
import BotaoMagnetico from '../BotaoMagnetico/BotaoMagnetico';
import Icone from '../Icone/Icone';
import { servicos } from '../../dados/servicos';
import { contato } from '../../dados/contato';
import { linkWhatsApp, montarMensagemOrcamento } from '../../utils/whatsapp';
import './Orcamento.css';

const VAZIO = { nome: '', empresa: '', servico: '', mensagem: '' };
const OPCOES_SERVICO = [...servicos.map((s) => s.titulo), 'Outro / ainda não sei'];

function validar(dados) {
  const erros = {};
  if (!dados.nome.trim()) erros.nome = 'Diga como podemos te chamar.';
  if (!dados.servico) erros.servico = 'Escolha uma opção.';
  if (dados.mensagem.trim().length < 10) erros.mensagem = 'Conte um pouco mais (mínimo de 10 caracteres).';
  return erros;
}

/** Formulário que monta a mensagem de orçamento e abre a conversa no WhatsApp. */
export default function Orcamento() {
  const [dados, setDados] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  const alterar = (e) => {
    const { name, value } = e.target;
    setDados((d) => ({ ...d, [name]: value }));
    if (erros[name]) setErros((er) => ({ ...er, [name]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validar(dados);
    setErros(encontrados);
    if (Object.keys(encontrados).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(encontrados)[0]}"]`)?.focus();
      return;
    }
    window.open(linkWhatsApp(contato.whatsapp, montarMensagemOrcamento(dados)), '_blank', 'noopener');
    setEnviado(true);
    setDados(VAZIO);
  };

  const campo = (nome) => ({
    id: `orc-${nome}`,
    name: nome,
    value: dados[nome],
    onChange: alterar,
    'aria-invalid': Boolean(erros[nome]),
    'aria-describedby': erros[nome] ? `orc-${nome}-erro` : undefined,
  });

  const erro = (nome) =>
    erros[nome] && <span id={`orc-${nome}-erro`} className="orcamento__erro" role="alert">{erros[nome]}</span>;

  return (
    <section id="orcamento" className="orcamento secao">
      <div className="orcamento__grade container">
        <Revelar className="orcamento__chamada">
          <p className="rotulo-secao" data-revelar>Orçamento</p>
          <h2 className="titulo-secao" data-revelar>
            Vamos tirar sua ideia <em>do papel?</em>
          </h2>
          <p className="orcamento__texto" data-revelar>
            Conte o que você precisa. Respondemos em até 24 horas com os próximos passos, sem compromisso.
          </p>
          <div className="orcamento__contatos" data-revelar>
            <BotaoMagnetico variante="secundario" href={linkWhatsApp(contato.whatsapp, contato.mensagemPadrao)}>
              <Icone nome="MessageCircle" tamanho={18} /> Prefiro chamar direto
            </BotaoMagnetico>
            <a className="orcamento__email" href={`mailto:${contato.email}`}>
              <Icone nome="Mail" tamanho={18} /> {contato.email}
            </a>
          </div>
        </Revelar>

        <Revelar>
          <form className="orcamento__form" onSubmit={enviar} noValidate data-revelar>
            <div className="orcamento__linha">
              <div className="orcamento__campo">
                <label htmlFor="orc-nome">Seu nome *</label>
                <input type="text" autoComplete="name" placeholder="Maria Souza" {...campo('nome')} />
                {erro('nome')}
              </div>
              <div className="orcamento__campo">
                <label htmlFor="orc-empresa">Empresa <span>(opcional)</span></label>
                <input type="text" autoComplete="organization" placeholder="Padaria Central" {...campo('empresa')} />
              </div>
            </div>

            <div className="orcamento__campo">
              <label htmlFor="orc-servico">O que você precisa? *</label>
              <select {...campo('servico')}>
                <option value="" disabled>Selecione um serviço</option>
                {OPCOES_SERVICO.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {erro('servico')}
            </div>

            <div className="orcamento__campo">
              <label htmlFor="orc-mensagem">Conte sobre o projeto *</label>
              <textarea rows={5} placeholder="Quero automatizar o atendimento dos meus clientes no WhatsApp..." {...campo('mensagem')} />
              {erro('mensagem')}
            </div>

            <BotaoMagnetico type="submit" className="orcamento__enviar">
              Enviar pelo WhatsApp <Icone nome="ArrowUpRight" tamanho={18} />
            </BotaoMagnetico>

            <p className="orcamento__nota" aria-live="polite">
              {enviado
                ? 'Abrimos o WhatsApp com sua mensagem pronta. É só tocar em enviar.'
                : 'Ao enviar, o WhatsApp abre com sua mensagem já escrita.'}
            </p>
          </form>
        </Revelar>
      </div>
    </section>
  );
}
