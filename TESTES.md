# Relatório de testes — 0.1.0

## Verificado neste ambiente

- `node --check` para os módulos de interface, servidor e exportação.
- `npm test`: 2 testes automatizados aprovados, sem falhas. A suíte API verifica cadastro, autenticação, bloqueio sem sessão, origem de requisição, isolamento entre duas contas, validação de quantidade, persistência, repetição idempotente, edição com data original, conflito de edição, exclusão lógica, recuperação de senha e invalidação da sessão anterior.
- Gerador XLSX: três abas, conteúdo textual (sem execução como fórmula), hyperlink e valor numérico. Um arquivo de exemplo foi aberto com openpyxl para confirmar as três planilhas, número e link.
- Servidor local respondeu à rota de configuração.

## Ainda não validado

- Teste visual/end-to-end em Chromium: navegador do ambiente retornou ERR_BLOCKED_BY_ADMINISTRATOR ao tentar abrir localhost. Não afirmar que a interface ou o fluxo offline estão homologados.
- Publicação no GitHub e Cloudflare; acesso/credenciais de publicação e configuração D1 real indisponíveis. Não há link oficial.
- Google OAuth, Drive API real, autorização, cotas, câmera/galeria no iOS e Android, upload com reconexão.
- Sincronização real entre dispositivos, reinstalação e atualização PWA, testes de desempenho e de recuperação de falhas, impressão PDF em Safari e Chrome.
- Auditoria de segurança, LGPD, política de retenção, proteção de cache local em equipamento compartilhado.

## Limitações implementadas conscientemente

Recuperação por código em vez de e-mail; lembretes somente com app aberto; PDF por impressão do navegador; fila de fotos exige app aberto e token Google válido; backup de metadados sem os arquivos de fotos; exclusão lógica dos registros e exclusão manual dos arquivos no Drive. Não há notificações push nem garantia de funcionamento com dados reais até a homologação. Não houve contratação de serviços.