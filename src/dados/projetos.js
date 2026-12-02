// EDITE AQUI os projetos do portfólio.
// imagem: caminho em /public (ex: '/projetos/meu-app.jpg') ou deixe null para usar a capa padrão.
// link: URL do projeto ou null.
export const projetos = [
  {
    titulo: 'Agentes de IA',
    categoria: 'Automação e IA',
    descricao: 'Agente no WhatsApp que atende 24h, tira dúvidas sobre cursos, valores e grade, conduz até a matrícula e automatiza processos internos de vários setores.',
    tecnologias: ['API OpenAI', 'n8n', 'APIs externas'],
    imagem: '/projetos/agentes-ia.webp',
    link: null,
  },
  {
    titulo: 'Dashboard de gestão automático',
    categoria: 'Dados e automação',
    descricao: 'Painel que se atualiza sozinho todo dia: busca pedidos, cursos e alunos na plataforma do cliente via API, organiza tudo sem guardar dados pessoais e mostra faturamento, vendas, cursos mais vendidos, formas de pagamento e horários de pico, sem ninguém digitar nada.',
    tecnologias: ['n8n', 'Google Planilhas', 'Apps Script', 'API REST'],
    imagem: '/projetos/dashboard-gestao.webp',
    link: null,
  },
  {
    titulo: 'Consultório de dermatologia',
    categoria: 'Site institucional',
    descricao: 'Site para dermatologista com agendamento direto pelo WhatsApp, tratamentos separados entre clínico e estético, comparador interativo de antes e depois (é só arrastar a linha), depoimentos de pacientes e localização no mapa.',
    tecnologias: ['React', 'Vite'],
    imagem: '/projetos/site-medico.webp',
    link: 'https://nicodemostraspadini.com.br/',
  },
  {
    titulo: 'Conversor de PDF para Excel',
    categoria: 'Software sob medida',
    descricao: 'Software que lê PDFs e fotos de documentos, como cartões de ponto, extratos bancários e relatórios, e transforma os dados em planilhas do Excel automaticamente, eliminando a digitação manual no escritório contábil.',
    tecnologias: ['Python', 'PySide6', 'PyMuPDF', 'OCR com IA'],
    imagem: '/projetos/conversor-pdf-excel.webp',
    link: null,
  },
];
