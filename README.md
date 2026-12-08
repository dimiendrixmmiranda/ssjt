<div align="center">

# SSJT — Sistema de Saúde de Joaquim Távora

**Uma plataforma web para organizar processos administrativos e operacionais da saúde municipal.**

<br />

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql)
![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-orange)

</div>

---

## Sobre o projeto

O **SSJT (Sistema de Saúde de Joaquim Távora)** é uma aplicação web desenvolvida para apoiar a organização de rotinas da rede municipal de saúde. O sistema centraliza informações e fluxos relacionados a pacientes, profissionais, unidades de atendimento, encaminhamentos, agendas e documentos.

O projeto foi construído do zero, com foco em transformar necessidades reais de operação em funcionalidades digitais, mantendo uma estrutura de código organizada, regras de acesso, relacionamentos consistentes no banco de dados e interfaces reutilizáveis.

> O objetivo do SSJT é reduzir a dispersão de informações e facilitar o trabalho diário dos usuários envolvidos nos processos de atendimento e gestão.

## Visão geral

O sistema reúne funcionalidades de gestão em uma aplicação autenticada, com módulos específicos para diferentes processos.

- Cadastro e administração de usuários, com níveis de acesso.
- Organização de pacientes, profissionais e unidades de atendimento.
- Gestão de encaminhamentos e acompanhamento de status.
- Planejamento de agendas de prestadores.
- Registro de protocolos de exames e pacientes vinculados.
- Emissão e visualização de documentos em PDF.
- Liberação e registro de exames de raio-X.
- Interfaces com filtros, paginação, formulários e diálogos de confirmação.

## Módulos e funcionalidades

### Autenticação e controle de acesso

- Autenticação por credenciais.
- Validação de usuário ativo durante o login.
- Senhas armazenadas por meio de hash com bcrypt.
- Controle de permissões por tipo de conta.
- Administração de contas restrita ao perfil de maior privilégio.
- Política de senha definida para criação, alteração e redefinição: mínimo de 8 caracteres.

Perfis de acesso previstos no domínio:

| Perfil | Responsabilidade |
| --- | --- |
| `SENIOR_ADMIN` | Administração de contas e acesso privilegiado |
| `ADMIN` | Administração operacional do sistema |
| `ENFERMEIRO` | Acesso às rotinas compatíveis com a função |
| `RECEPCAO` | Acesso às rotinas compatíveis com a função |

As permissões efetivas devem ser conferidas nas regras de cada rota e tela da versão publicada.

### Cadastros e estrutura administrativa

O sistema contempla entidades essenciais para a operação, como:

- Usuários e tipos de conta.
- Pacientes, incluindo cadastro completo e provisório.
- Prestadores e profissionais.
- Locais e unidades de atendimento.
- Procedimentos e especialidades.
- Agentes comunitários de saúde.

Os cadastros são conectados por relacionamentos no banco de dados, permitindo que as informações sejam utilizadas em diferentes módulos sem duplicar os dados principais.

### Encaminhamentos

O módulo de encaminhamentos permite acompanhar solicitações e seus estados no fluxo de regulação.

Status do domínio incluem:

- `AGUARDANDO_REGULACAO`
- `EM_ESPERA`
- `AGENDADO`
- `TIRADO_DA_FILA`

A interface permite filtrar registros por informações do paciente, como nome, CPF ou Cartão SUS, e por status. O processo de agendamento registra informações como data, prestador executante e local de atendimento.

### Agenda de prestadores

O módulo de agenda organiza a programação de prestadores por data e unidade.

Informações associadas à agenda incluem:

- Data e prestador.
- Unidade de atendimento.
- Período (manhã, tarde ou noite).
- Número da sala.
- Observações.
- Usuário responsável pelo registro.

A estrutura do banco possui uma restrição de unicidade para evitar duplicidade de sala, período, data e unidade.

### Protocolos de exames

O módulo de protocolos permite criar um protocolo de realização de exames e vincular a ele os pacientes correspondentes.

Cada protocolo pode reunir:

- Prestador responsável.
- Unidade de atendimento.
- Data de realização.
- Lista de pacientes vinculados.

Os registros dos pacientes podem incluir nome, data de nascimento, exames solicitados, endereço, agente comunitário responsável e indicação de recebimento.

Os pacientes são vinculados ao protocolo, e a exclusão do protocolo está estruturada para remover os registros dependentes por relacionamento em cascata.

### Liberação de raio-X

Módulo destinado ao registro de liberações de exames de **raio-X**.

Funcionalidades e dados do processo incluem:

- Identificação do paciente e data de nascimento.
- Tipo de raio-X.
- Usuário responsável pelo registro.
- Data e hora.
- Médico solicitante, quando informado.
- Inativação de registros, preservando o histórico em vez de simplesmente apagá-los.
- Visualização e emissão de documento em PDF.

### Documentos e relatórios em PDF

O sistema utiliza geração de documentos para apoiar a impressão e o compartilhamento de informações operacionais.

Os documentos incluem, conforme o módulo:

- Agenda de prestadores.
- Protocolos de exames.
- Documentos de liberação de raio-X.
- Formulários relacionados a procedimentos e exames.

Os PDFs são desenvolvidos com `@react-pdf/renderer`, com componentes reutilizáveis para cabeçalho, rodapé, tabelas e linhas. A identidade visual utiliza elementos institucionais do sistema, incluindo o brasão e tons de verde.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| [Next.js](https://nextjs.org/) 16 | Framework web, rotas e API |
| [React](https://react.dev/) 19 | Construção da interface |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [NextAuth.js](https://next-auth.js.org/) | Autenticação e sessão |
| [Prisma](https://www.prisma.io/) | ORM, modelagem e acesso ao banco |
| [PostgreSQL](https://www.postgresql.org/) | Banco de dados relacional |
| [Neon](https://neon.tech/) | PostgreSQL gerenciado em nuvem |
| [bcrypt](https://github.com/kelektiv/node.bcrypt.js) | Hash de senhas |
| [PrimeReact](https://primereact.org/) | Componentes de interface utilizados em diálogos e paginação |
| [React Icons](https://react-icons.github.io/react-icons/) | Ícones |
| [@react-pdf/renderer](https://react-pdf.org/) | Geração e visualização de PDFs |

> As versões registradas durante o desenvolvimento incluem Next.js 16.4.x, React 19.3.x, Prisma Client 7.10.x e Node.js 24.20.x. Confira o `package.json` e o lockfile do repositório para os números exatos da instalação atual.

## Arquitetura e organização

O SSJT segue uma organização por funcionalidades, com separação entre interface, hooks de acesso a dados, rotas de API, utilitários e componentes compartilhados.

Estrutura ilustrativa dos diretórios:

```text
ssjt/
├── app/
│   ├── api/                  # Endpoints da aplicação
│   └── dashboard/
│       └── menu/              # Páginas dos módulos
├── components/
│   ├── inputs/                # Campos e controles reutilizáveis
│   ├── pdf/                   # Componentes de documentos PDF
│   └── ...                    # Componentes compartilhados
├── hooks/                      # Hooks para consultas e operações
├── prisma/                     # Schema e migrações
├── generated/
│   └── prisma/                 # Cliente Prisma gerado
├── utils/                       # Funções utilitárias
├── public/
│   └── logo/                   # Identidade visual
├── auth.ts                      # Configuração de autenticação
└── prisma.config.ts              # Configuração do Prisma
```

A estrutura acima é uma referência baseada na organização utilizada durante o desenvolvimento; os diretórios podem variar conforme a versão atual do projeto.

### Padrões adotados

- Componentes reutilizáveis para formulários, seletores, diálogos e campos.
- Hooks personalizados para centralizar consultas e operações recorrentes.
- Rotas de API separadas da camada visual.
- Modelagem relacional com Prisma.
- Tipagem compartilhada entre componentes e operações.
- Estado de filtro aplicado por ação explícita, evitando consultas a cada alteração de campo quando não necessário.
- Carregamento dinâmico de visualizadores PDF que dependem do navegador, evitando renderização incompatível no servidor.

## Modelagem de dados

O banco relacional representa entidades do domínio da saúde municipal e seus relacionamentos.

Entre os principais conceitos do modelo:

- `Usuario`
- `Paciente`
- `Prestador`
- `Procedimento`
- `Local`
- `Encaminhamento`
- `AgendamentoDePrestador`
- `ProtocoloDeExame`
- `PacienteDoProtocoloDeExame`
- `LiberacaoDeRaioX`
- `AgenteComunitario`

A modelagem utiliza enums para representar estados e categorias, relacionamentos entre entidades, campos opcionais quando o processo permite e restrições para proteger a consistência dos dados.

## Interface e experiência de uso

A interface foi desenvolvida para uso administrativo cotidiano, priorizando clareza e consistência.

- Identidade visual institucional com paleta de verdes.
- Componentes reutilizáveis para entradas de texto, seletores e datas.
- Diálogos personalizados para confirmação e retorno de operações.
- Filtros e paginação em tabelas.
- Estados de carregamento para operações que dependem de dados.
- Pré-visualização de documentos PDF dentro da aplicação.

## Segurança e integridade

O projeto incorpora práticas importantes para uma aplicação administrativa:

- Autenticação de usuários.
- Senhas armazenadas com hash, não em texto puro.
- Verificação de conta ativa.
- Controle de acesso por perfil.
- Validação de dados nas operações.
- Restrições e relacionamentos no banco de dados.
- Exclusão em cascata para dados dependentes em casos definidos pelo domínio.
- Inativação lógica em registros que precisam manter histórico.

**Observação:** o sistema trabalha com dados de saúde e informações pessoais. Antes de qualquer publicação ou uso em produção, é necessário revisar controles de acesso em todas as rotas, proteção de dados, logs, backups, política de retenção e requisitos aplicáveis da LGPD. Não utilize dados reais de pacientes em ambientes de demonstração ou repositórios públicos.

## Executar localmente

### Pré-requisitos

- Node.js (versão compatível com o projeto; durante o desenvolvimento foi utilizado Node.js 24).
- npm.
- Banco PostgreSQL, local ou gerenciado (por exemplo, Neon).
- Variáveis de ambiente configuradas.

### Instalação

```bash
# Clone o repositório
git clone <URL_DO_REPOSITORIO>

# Entre na pasta
cd ssjt

# Instale as dependências
npm install
```

### Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto e configure as variáveis exigidas pela aplicação.

Exemplo ilustrativo:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
AUTH_SECRET="gere-um-segredo-forte-para-a-autenticacao"
```

O nome exato das variáveis deve ser confirmado nos arquivos de configuração do Prisma e do NextAuth da versão atual. **Nunca envie `.env.local`, credenciais ou segredos para o Git.**

### Banco de dados e Prisma

O projeto utiliza Prisma para gerenciar o schema e o acesso ao PostgreSQL. Após configurar a conexão:

```bash
# Aplicar migrações existentes (ambiente de desenvolvimento)
npx prisma migrate dev

# Gerar o cliente Prisma, se necessário
npx prisma generate
```

O projeto possui configuração do Prisma em `prisma.config.ts` e utiliza um diretório de saída personalizado para o cliente gerado. Confira o script e o caminho definidos no repositório antes de executar comandos de migração em produção.

### Iniciar o servidor

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts disponíveis

Consulte `package.json` para os scripts atualizados. Em projetos Next.js, os comandos comuns são:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Os scripts podem variar conforme a configuração atual do repositório.

## Estado do projeto

O SSJT está em desenvolvimento contínuo. Os módulos descritos refletem funcionalidades e estruturas trabalhadas ao longo da implementação; antes de divulgar uma versão pública, revise a branch atual e marque cada item conforme o estado real do código.

### Próximos passos possíveis

- Revisão completa de autorização em endpoints e operações.
- Testes automatizados para regras de negócio e rotas críticas.
- Melhorias contínuas de desempenho em consultas e telas com grandes volumes de dados.
- Refinamento da documentação técnica e do processo de implantação.
- Avaliação de notificações automatizadas para lembretes de agendamento.
- Monitoramento, backups e estratégia de recuperação para ambiente de produção.

## Aprendizados e desafios técnicos

Durante o desenvolvimento, o projeto envolveu:

- Construção de uma aplicação full-stack desde a estrutura inicial.
- Modelagem de um domínio com entidades relacionadas.
- Implementação de autenticação e autorização por perfil.
- Criação de formulários e componentes reutilizáveis.
- Integração de páginas, hooks, endpoints e banco de dados.
- Tratamento de estados de carregamento e atualização de dados.
- Geração de PDFs com paginação, cabeçalhos, rodapés e dados dinâmicos.
- Ajustes de desempenho e manutenção de código TypeScript.

## Autor

**Desenvolvido por:** Dimi Endrix Martins Miranda

Projeto desenvolvido como experiência prática em desenvolvimento de software, aplicando tecnologias modernas de desenvolvimento web a um cenário de gestão de saúde municipal.

---

<div align="center">

**SSJT — Tecnologia para apoiar a organização da saúde municipal.**

</div>
