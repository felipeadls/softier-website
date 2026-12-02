/** Gera o link wa.me com a mensagem codificada. */
export function linkWhatsApp(numero, mensagem) {
  const digitos = String(numero).replace(/\D/g, '');
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}

/** Monta o texto enviado pelo formulário de orçamento. */
export function montarMensagemOrcamento({ nome, empresa, servico, mensagem }) {
  const linhas = [
    `Olá, Softier! Meu nome é ${nome.trim()}.`,
    empresa && empresa.trim() ? `Empresa: ${empresa.trim()}` : null,
    `Serviço de interesse: ${servico}`,
    '',
    mensagem.trim(),
  ];
  return linhas.filter((l) => l !== null).join('\n');
}
