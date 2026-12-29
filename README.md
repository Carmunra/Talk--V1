# Talkê

Aplicação de aulas de inglês com React/TypeScript, Express, Firebase Admin, planos mensais Asaas e Google Meet com link exclusivo por aula. Checkout Pro e Daily permanecem alternativas condicionadas à configuração, sem habilitação automática.

Estado atual e critérios de abertura: [Preparação de lançamento — 11/11/2026](docs/PREPARACAO_LANCAMENTO_2026_11_11.md). Código e testes não equivalem a uma implantação ou liberação de pagamentos reais.

Esta versão substitui os fluxos demonstrativos por autenticação no servidor, autorização por titular, reservas atômicas, confirmação de pagamento pelo provedor e atendimento de privacidade. O catálogo, reservas, diagnóstico, materiais, registros pedagógicos e administração usam o novo fluxo. Carteira pré-paga e saques internos não fazem parte deste lançamento.

Antes de publicar, consulte [Publicação](docs/PUBLICACAO.md) e [LGPD e proteção de menores](docs/PRIVACIDADE_OPERACAO.md). Credenciais, habilitação de split, identidade jurídica, homologação externa, matriz de retenção e procedimentos de aferição de idade permanecem requisitos do operador. Os indicadores de aprovação não substituem esses procedimentos.

O operador escolheu hospedar na AWS e manter Firebase para login/banco. O fluxo de [publicação AWS e recuperação](docs/PUBLICACAO_AWS.md) testa a imagem, verifica prontidão e atualiza site/manutenção com recibo de recuperação. Depende de contas reais, configuração dos ambientes e aprovação dos custos/acessos. A [alternativa Google Cloud](docs/PUBLICACAO_AUTOMATICA.md) permanece documentada, mas não é a rota selecionada.

## Engineering walkthrough · From booking to class

Talkê connects learners and teachers. The server checks who owns a booking, the payment provider confirms payment, and each lesson has its own meeting link.

```mermaid
flowchart TD
 A[React client] --> B[Express API]
 B --> C[Firebase Auth and Firestore]
 B --> D[Asaas subscription]
 D -->|Payment confirmation| B
 B --> E[Google Meet lesson link]
```

**Rehearsal with emulators** · With two test accounts, attempt to reserve the same slot. Check that only one reservation succeeds and that a user cannot access the other account’s booking. Use the test payment adapter for the checkout scenario. Keep real charges disabled.

| Question | Check |
| --- | --- |
| Do server modules pass the coverage thresholds? | `npm run test:coverage` |
| Are Firestore rules and concurrent reservations covered? | `npm run test:rules` |
| Does the simulated user journey work? | `npm run test:e2e` |

[Development setup](#desenvolvimento) · [Launch checklist](docs/PREPARACAO_LANCAMENTO_2026_11_11.md)

## Desenvolvimento

Requisitos: Node 22.23.4+, npm 10 e Java 21 para o emulador Firestore.

Copie .env.example e preencha o projeto Firebase e sua configuração pública web. Use um projeto de desenvolvimento separado, com Application Default Credentials. Instale com npm ci e execute npm run dev. O servidor não cria dados de demonstração, não usa banco em memória e falha quando o banco está indisponível.

## Verificação

- npm run lint inclui aplicação, testes e scripts.
- npm run test:coverage executa unitários/integrados com cobertura mínima de 80% de linhas, 70% de ramos e 75% de funções nos módulos do servidor.
- npm run test:rules valida negação de acesso direto, rollback e concorrência de reservas no Firestore emulado.
- npm run test:e2e usa Auth emulator e Cypress; pagamentos são controlados por um adaptador exclusivo de testes.
- npm run build requer configuração pública VITE_FIREBASE_* e gera dist/client, dist/server e dist/scripts.
- npm run verify:artifacts impede exposição de servidor, mapas de código, segredos e helpers de teste no cliente.
- npm audit identifica alertas conhecidos de dependências. O lockfile é npm; as versões transitivas corrigidas estão registradas em overrides.
- npm run verify:lockfile verifica os binários nativos de Windows/Linux/macOS antes da instalação. Se uma instalação local do npm remover dependências opcionais de outro sistema, regenere o lockfile em uma pasta limpa sem node_modules e revise as alterações antes de enviá-lo.

O fluxo CI não publica nem executa cobranças reais. Os testes de navegador não substituem homologação financeira, chamadas reais no provedor selecionado ou revisão de LGPD/ECA Digital. No Meet, o professor deve admitir os participantes e encerrar a chamada externa: consulte [Operação do Google Meet](VIDEO_GOOGLE_MEET.md).

## API e identidade

Bearer Firebase ID token é obrigatório nas rotas privadas. Não há autorização por x-user-id, e-mail hardcoded ou seletor de demonstração. Cadastro e termos são ligados ao UID. Com menores habilitados, adultos aguardam aferição de idade e dependentes aguardam validação do vínculo.

As regras Firestore/Storage negam acesso pelo navegador. Firebase Admin depende de IAM e dos controles da API. Regras remotas precisam ser implantadas explicitamente; nenhuma implantação é feita automaticamente ao iniciar a aplicação.

Os detalhes operacionais e critérios de liberação comercial estão em docs/PUBLICACAO.md.

Os resultados executados e seus limites estão em [Validação](docs/VALIDACAO.md).

A infraestrutura preparada e os procedimentos de ativação, restauração e incidentes estão em [Operação](docs/OPERACAO.md). A configuração Terraform é validada com provedor simulado; a ativação requer projeto, imagem, contatos, segredos e aprovações reais.
