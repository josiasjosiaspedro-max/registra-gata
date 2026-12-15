# Registra+ — versão de desenvolvimento 0.1.0

Aplicativo PWA para registrar atividades administrativas escolares. Este pacote contém interface, API, esquema D1, servidor local SQLite e testes. Não é uma publicação oficial nem uma versão auditada para uso com dados reais.

## Testar no computador, sem serviços pagos

1. Instale Node.js 22 ou superior (gratuito).
2. Extraia este ZIP e abra um terminal dentro da pasta `registra-plus`.
3. Execute `npm start` (não há dependências de runtime para instalar).
4. Abra `http://127.0.0.1:8787` no navegador do mesmo computador.
5. Crie uma conta de teste e guarde o código de recuperação em lugar seguro. Use apenas dados fictícios até concluir os testes de segurança e implantação.
6. Execute `npm test` para testar a API e o gerador XLSX.

O servidor local cria `registra.local.sqlite` na pasta do projeto. Não envie esse arquivo ao GitHub: contém dados de usuários. Para executar os testes use a base temporária criada automaticamente.

## Publicação gratuita na Cloudflare (ainda não efetuada)

Crie um projeto e banco exclusivos. Não reutilize banco nem configuração de outro aplicativo. Confira se sua conta está no plano **Workers Free** e não habilite Workers Paid, recursos pagos, domínio comprado ou faturamento. Se atingir um limite gratuito, interrompa a operação e mantenha as pendências locais; não faça upgrade automático.

```sh
npx wrangler login
npx wrangler d1 create registra-plus
```

Copie o ID de banco retornado para `database_id` no arquivo `wrangler.toml`, substituindo o marcador `SUBSTITUA_PELO_ID_D1`. Aplique a migração apenas ao banco novo:

```sh
npx wrangler d1 migrations apply registra-plus --remote
npx wrangler deploy
```

A Cloudflare exibirá o endereço real do Worker. O endereço não é conhecido até a publicação. Confirme cadastro, login, isolamento entre usuários, persistência, sincronização, cotas de CPU e armazenamento e exportação em dois dispositivos antes de autorizar o uso. O hashing de senha é PBKDF2-SHA256 com 100.000 iterações; valide o tempo no plano gratuito antes de publicar e revise a segurança para produção. Não reduza a segurança para adequar ao plano sem revisão técnica.

Para versionar, crie um repositório privado novo chamado `registra-plus` no GitHub. Não inclua arquivos de banco, credenciais, documentos ou fotos de usuários.

## Google Drive (configuração necessária)

1. Abra https://console.cloud.google.com/ e crie um projeto específico, sem ativar faturamento.
2. Ative a Google Drive API, configure a tela de consentimento e crie credenciais OAuth 2.0 do tipo aplicativo Web. Se a política da instituição exigir, utilize conta institucional autorizada e configuração interna.
3. Adicione a origem JavaScript do endereço HTTPS real do Worker (e, para testes, a origem `http://127.0.0.1:8787`). Configure os usuários de teste, se necessário.
4. Copie o ID público de cliente OAuth para `GOOGLE_CLIENT_ID` em `wrangler.toml`. Não inclua segredo de cliente; este fluxo utiliza Google Identity Services com token de acesso temporário no navegador.
5. Publique novamente e abra Configurações → Conectar Google Drive. Conceda o acesso `drive.file`. Use a mesma conta Google autorizada em todos os dispositivos associados ao mesmo perfil Registra+.
6. Cadastre uma atividade fictícia com foto. Verifique que a pasta `Registra+/ano/mês/dia/atividade/identificador` foi criada, que as fotos são privadas e que os links no Excel funcionam apenas para quem já possui permissão. Verifique também a cota de armazenamento.

Não há armazenamento de fotografias em D1: os arquivos ficam no IndexedDB do dispositivo até serem enviados diretamente ao Drive. O token Google expira e pode ser necessário reconectar. O envio ocorre quando o app está aberto e autorizado, não em segundo plano com o app fechado. O envio real, a autorização, a compatibilidade iOS e a cota do Drive não foram testados neste ambiente. Se a autorização falhar, a fila local permanece; não limpe os dados do navegador até a sincronização. O módulo de quota é de consulta manual. Links privados não concedem acesso por si só. As fotos desvinculadas permanecem no Drive até exclusão manual pelo proprietário.

## Uso e instalação

Abra o endereço HTTPS publicado no Safari do iPhone/iPad e escolha Compartilhar → Adicionar à Tela de Início. No Android, use a opção de instalação no Chrome. No computador, acesse o navegador. O modo offline exige uma primeira abertura e autenticação bem-sucedidas online, com armazenamento local disponível. O aplicativo guarda um cache por conta no dispositivo; utilize apenas aparelhos confiáveis e protegidos, não computadores compartilhados. Se precisar sair, sincronize primeiro. Limpar dados do navegador pode apagar pendências ainda não enviadas.

A recuperação de senha usa um código aleatório fornecido no cadastro e renovado a cada recuperação, sem serviço de e-mail. O perfil permite editar nome, instituição, função e tema, não o e-mail de acesso. Sessões duram até 30 dias. Lembretes locais são exibidos enquanto o app está aberto; notificações push em segundo plano não estão implementadas. A opção PDF gera uma página formatada e usa a impressão/salvar PDF do navegador. O backup JSON exporta metadados dos registros e links já enviados, não os arquivos de imagem. Não substitui um backup completo do Drive. Não há integração automática com conta Google institucional nem exclusão física integral de todos os dados nesta versão.

## Custos e limites

- Código sem dependências de runtime pagas; teste local sem assinatura.
- Cloudflare Workers/D1 Free: confira as cotas atuais em https://developers.cloudflare.com/workers/platform/limits/ e https://developers.cloudflare.com/d1/platform/limits/ antes da publicação. A conta do proprietário deve continuar no plano gratuito.
- Google Drive API: utilize somente o nível padrão sem faturamento e o armazenamento disponível em uma conta autorizada. Verifique as cotas atuais em https://developers.google.com/workspace/drive/api/guides/quotas. Não compre armazenamento adicional; se a cota for atingida, mantenha a fila local e resolva o espaço com a instituição.
- O aplicativo não inclui checkout, assinatura ou upgrade automático. Não é possível garantir gratuidade se o proprietário contratar serviços externos, mudar de plano ou exceder limites em contas com faturamento ativado.

## Privacidade e manutenção

Não use fotos de documentos ou dados de alunos sem autorização institucional e avaliação dos requisitos de privacidade. Não há processamento por IA, compartilhamento público automático ou envio de fotos para outro serviço. HTTPS na implantação, cookies HttpOnly/SameSite, hashes de senha e recuperação, escopo Drive restrito e consultas por usuário foram implementados. O cache local não é criptografado pelo aplicativo. Exclusão de registros é lógica para permitir sincronização; a eliminação definitiva e a política de retenção devem ser definidas com a instituição. Não declare conformidade integral com LGPD sem auditoria. A versão necessita teste de interface e revisão de segurança antes de uso institucional.

Consulte `TESTES.md` para resultados e pendências.
## Atualização da conexão Google Drive — 15/12/2026

A configuração OAuth Web já está registrada em `wrangler.toml`. No primeiro acesso, o usuário escolhe sua conta Google; a vinculação identifica a conta autorizada e impede reconexão com outra conta. O envio de fotos exige autorização vigente. Para validar a atualização, publique a branch `main` no Worker existente `registra-plus`, mantendo o banco D1 já vinculado. Confirme `/api/config` e teste com uma foto fictícia antes de liberar para uso real. Não inclua segredo OAuth nem altere o plano gratuito. O teste `tests/drive.test.mjs` cobre cenários simulados; a autorização e o envio reais ainda precisam ser validados.
