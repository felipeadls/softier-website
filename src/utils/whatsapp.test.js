import { describe, it, expect } from 'vitest';
import { linkWhatsApp, montarMensagemOrcamento } from './whatsapp';

describe('linkWhatsApp', () => {
  it('codifica acentos, & e ? na mensagem', () => {
    expect(linkWhatsApp('5511999999999', 'Olá & tudo?')).toBe(
      'https://wa.me/5511999999999?text=Ol%C3%A1%20%26%20tudo%3F'
    );
  });
  it('remove caracteres não numéricos do número', () => {
    expect(linkWhatsApp('+55 (11) 99999-9999', 'oi')).toBe('https://wa.me/5511999999999?text=oi');
  });
});

describe('montarMensagemOrcamento', () => {
  it('inclui nome, serviço e mensagem; omite empresa vazia', () => {
    const m = montarMensagemOrcamento({ nome: 'Ana', empresa: '', servico: 'Automação', mensagem: 'Preciso integrar\no CRM' });
    expect(m).toContain('Ana');
    expect(m).toContain('Automação');
    expect(m).toContain('Preciso integrar\no CRM');
    expect(m).not.toContain('Empresa');
  });
});
