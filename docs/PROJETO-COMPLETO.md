# CredLeak Radar — Documentação Completa do Projeto

> **Aluno:** Davi Alencar  
> **Disciplina:** Segurança no ciberespaço  
> **Arcabouço:** CyBOK (Cyber Security Body of Knowledge)  
> **Tipo:** Projeto acadêmico de ciberproteção defensiva

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Problema, solução e benefícios](#2-problema-solução-e-benefícios)
3. [Fundamentação CyBOK e LGPD](#3-fundamentação-cybok-e-lgpd)
4. [Arquitetura da solução](#4-arquitetura-da-solução)
5. [Stack e estrutura do código](#5-stack-e-estrutura-do-código)
6. [Funcionalidades por tela](#6-funcionalidades-por-tela)
7. [Verificação em duas camadas](#7-verificação-em-duas-camadas)
8. [Motor de score de risco](#8-motor-de-score-de-risco)
9. [CredAssist — sistema especialista](#9-credassist--sistema-especialista)
10. [Dados fictícios da demo](#10-dados-fictícios-da-demo)
11. [Persistência e fluxo de estado](#11-persistência-e-fluxo-de-estado)
12. [Como executar](#12-como-executar)
13. [Demonstração e apresentação](#13-demonstração-e-apresentação)
14. [Limitações honestas](#14-limitações-honestas)
15. [Evolução futura](#15-evolução-futura)
16. [Referências e documentos relacionados](#16-referências-e-documentos-relacionados)

---

## 1. Visão geral

O **CredLeak Radar** é uma plataforma B2B (simulada) para **monitoramento de exposição de credenciais** de equipes corporativas. O gestor cadastra funcionários, executa uma verificação em duas camadas (e-mail + senha), obtém um **score de risco de 0 a 100**, um **plano de ação priorizado** e um **relatório executivo** com referências à LGPD.

### Características principais

| Aspecto | Detalhe |
|---------|---------|
| **Execução** | 100% no navegador (frontend) |
| **Backend** | Nenhum — sem servidor próprio |
| **Senha** | Verificação **real** via API Pwned Passwords (k-anonymity) |
| **E-mail** | Breaches **simulados** (mock) — API real exige chave paga + backend |
| **Assistente** | CredAssist — expert system por regras, **sem API de IA** |
| **Persistência** | `localStorage` no navegador |
| **Finalidade** | Educacional / acadêmica — dados fictícios |

### O que o projeto **não** é

- Não é ferramenta ofensiva (não explora vulnerabilidades alheias).
- Não substitui um SOC profissional, MFA corporativo ou auditoria de segurança.
- Não consulta a API real de breaches por e-mail da HIBP (limitação didática documentada).

---

## 2. Problema, solução e benefícios

### 2.1 Problema identificado

PMEs (pequenas e médias empresas) **não monitoram** se as credenciais dos funcionários já vazaram em incidentes públicos.

Cadeia de risco:

1. **60%+** dos vazamentos envolvem credenciais reutilizadas (Verizon DBIR).
2. Funcionários usam a **mesma senha** em sites pessoais e sistemas corporativos.
3. Quando um site pessoal vaza, a **conta corporativa fica exposta** (credential stuffing / account takeover).
4. PMEs **não têm SOC** para detectar exposição proativamente.

**Impactos:** account takeover, vazamento de dados corporativos, multas e sanções LGPD.

### 2.2 Solução proposta — CredLeak Radar

1. **Cadastro da equipe** — nome, e-mail, cargo, MFA, privilégio, senha de teste.
2. **Verificação em duas camadas** — e-mail (mock) + senha (API real).
3. **Score de risco (0–100)** — combina múltiplos fatores ponderados.
4. **Priorização de ações** — rotação de senha, MFA, monitoramento.
5. **Relatório executivo** — resumo para gestão + artigos LGPD.
6. **CredAssist** — explica riscos em linguagem de negócio via regras.

### 2.3 Benefícios mensuráveis (demo com 5 membros)

| Métrica | Resultado esperado |
|---------|-------------------|
| Tempo de verificação | < 1 minuto para 5 membros |
| Credenciais expostas | 3 de 5 (senha vazada e/ou e-mail em breach) |
| Risco crítico | 2 membros (Ana Ribeiro e Diego Souza) |
| Privacidade | Senha nunca trafega em texto (k-anonymity) |
| Referência de custo | Account takeover ~ US$ 4,45M (IBM Cost of Data Breach) |

---

## 3. Fundamentação CyBOK e LGPD

### 3.1 CyBOK — áreas aplicadas

| Área CyBOK | Aplicação no CredLeak Radar |
|------------|----------------------------|
| **Authentication, Authorisation & Accountability (AAA)** | MFA como mitigação prioritária; least privilege (contas admin pesam mais no score); rotação de credenciais comprometidas |
| **Security Operations & Incident Management** | Detecção de exposição, triagem por score, plano de resposta, relatório executivo |

**Domínio:** proteção de identidade e credenciais corporativas.

### 3.2 Boas práticas implementadas

- **Privacy by design** — hash SHA-1 local; só 5 caracteres do hash vão à API.
- **Least privilege** — contas `admin` recebem peso extra no score.
- **MFA** — ausência de MFA aumenta risco; recomendação imediata para admins.
- **Rotação de credenciais** — plano de ação prioriza senhas vazadas.
- **Dados fictícios** — equipe e breaches de e-mail são mockados para demo segura.

### 3.3 LGPD — artigos mapeados

Definidos em `src/data/lgpd.js` e exibidos no relatório:

| Artigo | Título | Relevância |
|--------|--------|------------|
| **Art. 6º, VII** | Princípio da Segurança | Medidas técnicas contra acesso não autorizado |
| **Art. 46** | Segurança dos Dados | Proteção contra vazamento de dados pessoais |
| **Art. 48** | Comunicação de Incidente | Comunicação à ANPD e titulares em incidentes relevantes |
| **Art. 49** | Padrões de Segurança | Sistemas estruturados conforme boas práticas |

O CredAssist responde perguntas sobre LGPD citando Arts. 46 e 48 quando detecta exposição de credenciais.

---

## 4. Arquitetura da solução

### 4.1 Diagrama lógico

```
┌─────────────────────────────────────────────────────────────────┐
│                        NAVEGADOR (Cliente)                       │
│  React + Vite + Tailwind │ Web Crypto (SHA-1) │ localStorage    │
└───────────────┬─────────────────────────────┬───────────────────┘
                │                             │
                ▼                             ▼
┌───────────────────────────┐   ┌─────────────────────────────────┐
│     Serviços internos      │   │      Assistente inteligente      │
│  • Orquestrador de scan    │   │  CredAssist (expert system)      │
│  • Motor de score (0–100)  │   │  Motor de regras (recomendacoes) │
│  • Plano de ação + LGPD    │   │  Priorização · resumo · LGPD     │
└───────────────┬───────────┘   └─────────────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Fontes externas / dados                      │
│  • Pwned Passwords API (REAL) — k-anonymity                      │
│  • breachesMock.js (SIMULADO) — breaches por e-mail              │
│  • Artigos LGPD (referência estática)                            │
└─────────────────────────────────────────────────────────────────┘
```

Diagrama visual editável: [`docs/arquitetura.drawio`](arquitetura.drawio) — importar em [Draw.io](https://app.diagrams.net).

### 4.2 Fluxo k-anonymity (senha)

```
Senha no browser → SHA-1 local → Envia 5 chars do hash → API retorna sufixos → Compara local → contagem
```

A senha em **texto claro nunca sai do dispositivo**.

### 4.3 Fluxo do scan

```
Para cada membro da equipe:
  1. buscarBreaches(email)        → breachesMock.js
  2. verificarSenha(senhaTeste)   → Pwned Passwords API
  3. calcularRiscoMembro(...)     → risco.js
  4. Agregar equipe               → calcularRiscoEquipe(...)
```

Implementado em `src/context/RadarContext.jsx` → função `executarScan`.

---

## 5. Stack e estrutura do código

### 5.1 Tecnologias

| Camada | Tecnologia |
|--------|------------|
| UI | React 18 + Vite 5 |
| Estilo | Tailwind CSS 3 (tema SOC escuro) |
| Roteamento | React Router 6 |
| Criptografia | Web Crypto API (`crypto.subtle.digest`) |
| Estado | React Context + `localStorage` |
| APIs externas | Pwned Passwords (`api.pwnedpasswords.com/range/`) |

### 5.2 Estrutura de diretórios

```
credleak/
├── docs/
│   ├── PROJETO-COMPLETO.md      ← este arquivo
│   ├── APRESENTACAO.md          ← roteiro de slides
│   ├── ROTEIRO-DEMO.md          ← script palavra por palavra
│   ├── COMO-DETECTA-VAZAMENTOS.md
│   └── arquitetura.drawio
├── src/
│   ├── components/
│   │   ├── Layout.jsx           ← shell, navegação, tema
│   │   ├── CredAssist.jsx       ← chat flutuante
│   │   ├── RiskBadge.jsx        ← badge Crítico/Alto/Médio/Baixo
│   │   ├── RiskGauge.jsx        ← medidor semicircular 0–100
│   │   ├── StatCard.jsx         ← cards de métricas
│   │   ├── MemberRow.jsx        ← linha de membro na equipe
│   │   └── CSVImport.jsx        ← importação CSV de membros
│   ├── pages/
│   │   ├── Dashboard.jsx        ← painel principal
│   │   ├── Equipe.jsx           ← CRUD de membros
│   │   ├── Scan.jsx             ← execução do scan
│   │   ├── Resultado.jsx        ← detalhes por membro
│   │   ├── Plano.jsx            ← ações priorizadas
│   │   └── Relatorio.jsx        ← relatório executivo + export
│   ├── services/
│   │   ├── pwnedPasswords.js    ← k-anonymity + fallback offline
│   │   └── risco.js             ← score e classificação
│   ├── data/
│   │   ├── equipeExemplo.js     ← 5 membros fictícios
│   │   ├── breachesMock.js      ← breaches por e-mail
│   │   ├── lgpd.js              ← artigos LGPD
│   │   └── recomendacoes.js     ← CredAssist + plano de ação
│   ├── context/
│   │   └── RadarContext.jsx     ← estado global + scan
│   ├── App.jsx                  ← rotas
│   └── main.jsx                 ← bootstrap
├── package.json
└── README.md
```

### 5.3 Rotas da aplicação

| Rota | Página | Função |
|------|--------|--------|
| `/` | Dashboard | Métricas, gauge, top riscos |
| `/equipe` | Equipe | Cadastro, edição, CSV, reset |
| `/scan` | Verificação | Iniciar scan com barra de progresso |
| `/resultado` | Resultados | Lista e detalhe por membro |
| `/plano` | Plano | Ações recomendadas por prioridade |
| `/relatorio` | Relatório | Resumo executivo + LGPD + imprimir |

---

## 6. Funcionalidades por tela

### Dashboard (`/`)

- Cards: membros analisados, credenciais expostas, risco crítico, score da equipe.
- Gauge semicircular do risco agregado (0 = seguro, 100 = crítico).
- Top 3 maiores riscos com link para resultados.
- Botões: ver plano de ação, relatório executivo.
- **CredAssist** flutuante (disponível em todas as telas).

### Equipe (`/equipe`)

- Lista dos membros com cargo, MFA, nível de acesso.
- Adicionar/remover membros manualmente.
- Importar CSV (nome, e-mail, cargo, MFA, senha de teste).
- Botão **Reiniciar demo** — restaura `equipeExemplo` e limpa resultados.

### Verificação (`/scan`)

- Botão **Iniciar Verificação** — itera sobre cada membro.
- Barra de progresso (%).
- Indica se a API Pwned Passwords respondeu online ou caiu em fallback offline.

### Resultados (`/resultado`)

- Lista ordenada por score decrescente.
- Detalhe expandível: breaches de e-mail, resultado da senha (contagem Pwned), fatores de risco.
- Exemplos destacados na demo: **Diego Souza** (crítico) e **Ana Ribeiro** (crítico).

### Plano de ação (`/plano`)

- Ações geradas por `recomendarAcoes()` em `recomendacoes.js`.
- Prioridades: imediata, alta, média, baixa.
- Tipos: rotação de senha, MFA, monitoramento, credencial comprometida.

### Relatório (`/relatorio`)

- Resumo executivo estático (`resumoExecutivoEstatico`).
- Tabela de membros com score e severidade.
- Artigos LGPD aplicáveis.
- Botão **Exportar / Imprimir** (CSS `@media print`).

---

## 7. Verificação em duas camadas

### 7.1 Senha — REAL (Pwned Passwords)

**Arquivo:** `src/services/pwnedPasswords.js`

| Passo | O que acontece |
|-------|----------------|
| 1 | Recebe `senhaTeste` do membro |
| 2 | Calcula SHA-1 localmente via Web Crypto |
| 3 | Envia só os **5 primeiros caracteres** do hash para `GET /range/{prefixo}` |
| 4 | API retorna lista `SUFIXO:CONTAGEM` |
| 5 | Compara sufixo localmente → `vazada: true/false`, `contagem: N` |

**Exemplo:** senha `"password"` → hash `5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8` → contagem ~52 milhões.

**O que SABE:** se a senha já apareceu em vazamentos globais e quantas vezes.  
**O que NÃO SABE:** em qual breach, com qual e-mail, se foi esta pessoa específica.

**Fallback offline:** se a API falhar, verifica lista de senhas comuns (`123456`, `password`, etc.) com contagem simbólica `999999`.

### 7.2 E-mail — MOCK (breaches fictícios)

**Arquivo:** `src/data/breachesMock.js`

Consulta objeto `{ email → [breaches] }` com campos:

- `nome` — nome fictício do breach (ex.: CloudInvoice, GameServerLeak)
- `ano` — ano do vazamento simulado
- `tiposDados` — categorias expostas (E-mail, Senha, Cartão…)
- `senhaEmTextoClaro` — agrava o score se `true`

**Por que mock?** A API HIBP "breached account" (por e-mail) exige chave paga e chamadas server-side — incompatível com app 100% frontend.

### 7.3 Quem associa membro + e-mail + senha?

**O CredLeak Radar**, porque o gestor **cadastrou** a combinação na equipe. As APIs externas não cruzam e-mail com senha automaticamente neste projeto.

---

## 8. Motor de score de risco

**Arquivo:** `src/services/risco.js`

### 8.1 Fatores ponderados

| Fator | Peso | Condição |
|-------|------|----------|
| Senha vazada (Pwned) | +40 | `senha.vazada === true` |
| Senha em texto claro no breach | +20 | algum breach com `senhaEmTextoClaro` |
| Por breach de e-mail | +8 cada (máx. 24) | `breaches.length * 8`, limitado a 24 |
| Sem MFA | +15 | `membro.mfa === false` |
| Conta admin | +12 | `nivelAcesso === 'admin'` |
| Senha antiga | +10 | última troca > 365 dias |

Score final: `min(soma, 100)`, arredondado.

### 8.2 Classificação de severidade

| Score | Severidade |
|-------|------------|
| ≥ 75 | **Crítico** |
| ≥ 50 | **Alto** |
| ≥ 25 | **Médio** |
| < 25 | **Baixo** |

### 8.3 Agregação da equipe

`calcularRiscoEquipe(resultados)` retorna:

- `total` — membros analisados
- `expostos` — com senha vazada ou e-mail em breach
- `criticos` — severidade "Crítico"
- `scoreEquipe` — média aritmética dos scores
- `distribuicao` — contagem por severidade

### 8.4 Resultados esperados na demo

| Membro | Score | Por quê |
|--------|-------|---------|
| Ana Ribeiro | 100 (Crítico) | admin, sem MFA, senha `password` (52M+), 2 breaches, senha texto claro, senha antiga |
| Diego Souza | 100 (Crítico) | sem MFA, senha `123456`, 3 breaches (2 texto claro), senha antiga |
| Bruno Lima | ~73 (Alto) | senha `qwerty123` vazada, 1 breach, sem MFA |
| Carla Mendes | Baixo | MFA ativo, senha forte, zero breaches |
| Elaine Castro | Baixo | MFA ativo, senha forte, zero breaches |

---

## 9. CredAssist — sistema especialista

**Arquivos:** `src/components/CredAssist.jsx` + `src/data/recomendacoes.js`

### 9.1 O que é

Sistema especialista baseado em **regras** (não usa API de IA generativa). Simula a triagem que um analista de SOC faria — transforma dados técnicos em prioridades para o gestor.

### 9.2 Funções principais

| Função | Papel |
|--------|-------|
| `responderPergunta(pergunta, agregado, resultados)` | Responde no chat do CredAssist |
| `recomendarAcoes(resultado)` | Gera ações para o plano |
| `explicarRisco(resultado)` | Frase de risco por membro |
| `resumoExecutivoEstatico(agregado)` | Parágrafo do relatório |

### 9.3 Perguntas reconhecidas

| Padrão na pergunta | Resposta |
|--------------------|----------|
| prioridade, quem, urgente, crítico | Lista top riscos + ação imediata |
| resumo, executivo, equipe | Resumo agregado com LGPD |
| mfa, multifator, 2fa | Membros sem MFA |
| lgpd, conformidade, anpd | Arts. 46 e 48 + ações |
| senha, pwned, k-anonym | Senhas vazadas com contagem |
| nome do membro (ex.: Diego) | Risco + ações daquele membro |
| plano, ação, fazer | Mesmo que prioridades |

### 9.4 Ações recomendadas (prioridades)

1. **Rotacionar senha agora** — se senha vazada na Pwned Passwords.
2. **Assumir credencial comprometida** — se breach com senha em texto claro.
3. **Ativar MFA** — imediata para admin, alta para demais.
4. **Monitorar e orientar** — e-mail em breach sem senha direta.
5. **Manter monitoramento** — sem exposição relevante.

---

## 10. Dados fictícios da demo

### 10.1 Equipe (`equipeExemplo.js`)

| Nome | Cargo | Admin | MFA | Senha teste | Perfil de risco |
|------|-------|-------|-----|-------------|-----------------|
| Ana Ribeiro | CFO | Sim | Não | `password` | Crítico |
| Bruno Lima | Analista Financeiro | Não | Não | `qwerty123` | Alto |
| Carla Mendes | Admin TI | Sim | Sim | `C@rl4-2025!x9zQ` | Baixo |
| Diego Souza | Suporte | Não | Não | `123456` | Crítico |
| Elaine Castro | RH | Não | Sim | `Pr1mavera#Verde42` | Baixo |

### 10.2 Breaches mock por e-mail

| E-mail | Breaches |
|--------|----------|
| ana.ribeiro@… | CloudInvoice (2019, senha texto claro), MarketingList (2021) |
| bruno.lima@… | ForumDev (2020) |
| carla.mendes@… | nenhum |
| diego.souza@… | GameServerLeak (2016), ShopOnline (2018), SocialApp (2021) |
| elaine.castro@… | nenhum |

---

## 11. Persistência e fluxo de estado

**Chave localStorage:** `credleak-radar-estado`

**Campos persistidos:**

```json
{
  "equipe": [...],
  "resultados": [...],
  "ultimoScan": "2026-06-08T22:48:50.000Z",
  "scanOnline": true
}
```

**Context API (`RadarContext`):** expõe equipe, resultados, agregado, progresso do scan, e funções `adicionarMembro`, `removerMembro`, `importarCSV`, `executarScan`, `reiniciar`.

---

## 12. Como executar

### Pré-requisitos

- Node.js 18+ (recomendado 20+)
- npm

### Desenvolvimento

```bash
cd credleak
npm install
npm run dev
```

Abrir o endereço exibido no terminal (geralmente `http://localhost:5173`).

### Build de produção

```bash
npm run build
npm run preview
```

Deploy possível em Vercel, GitHub Pages ou qualquer host estático.

### Requisitos de rede

- Conexão com internet para verificação **real** de senha (API Pwned Passwords).
- Sem internet → fallback offline para senhas comuns apenas.

---

## 13. Demonstração e apresentação

### 13.1 Roteiro sugerido (~10 min)

1. **Dashboard** — contexto, métricas vazias → ir para Equipe.
2. **Equipe** — mostrar 5 membros fictícios e perfis (Ana admin sem MFA, Carla com MFA).
3. **Verificação** — iniciar scan, observar progresso.
4. **Resultados** — abrir Diego Souza (crítico) e Ana Ribeiro.
5. **Plano** — ações priorizadas (rotação + MFA).
6. **CredAssist** — perguntar *"Quem é prioridade?"*.
7. **Relatório** — exportar/imprimir com LGPD.

Script completo: [`ROTEIRO-DEMO.md`](ROTEIRO-DEMO.md).

### 13.2 Apresentação acadêmica

- Slides Canva: 8 slides, tema SOC escuro, tópicos curtos (você fala o resto).
- Roteiro markdown: [`APRESENTACAO.md`](APRESENTACAO.md).
- Diagrama de arquitetura: [`arquitetura.drawio`](arquitetura.drawio).

### 13.3 Perguntas frequentes na banca

| Pergunta | Resposta curta |
|----------|----------------|
| A senha vai para a internet? | Não. Só 5 caracteres do hash SHA-1 (k-anonymity). |
| Sabe em qual site vazou? | Senha: não. E-mail (mock): sim, nome fictício. |
| É a senha real do funcionário? | Na demo, é "senha de teste". Em produção, integração com AD ou gestor informaria. |
| Por que mock no e-mail? | API HIBP exige chave paga + backend; documentamos como limitação didática. |
| Usa IA / ChatGPT? | Não. CredAssist é expert system por regras, 100% no navegador. |

---

## 14. Limitações honestas

1. **Senha de teste ≠ senha real do AD** — demo didática; em produção exigiria integração corporativa.
2. **E-mail mock ≠ consulta HIBP real** — comportamento simulado.
3. **Score heurístico** — pesos definidos manualmente em `risco.js`; não substitui auditoria profissional.
4. **Sem autenticação de usuário** — qualquer pessoa com acesso ao browser vê os dados.
5. **localStorage** — dados ficam no dispositivo; não há sincronização entre máquinas.
6. **CredAssist limitado** — reconhece padrões de texto, não entende linguagem natural complexa.
7. **CORS / disponibilidade** — depende da API Pwned Passwords estar acessível.

---

## 15. Evolução futura

Possíveis extensões (fora do escopo acadêmico atual):

- Backend proxy para API HIBP de breaches por e-mail (com chave segura).
- Integração com Active Directory / SSO para senhas de teste automatizadas.
- LLMs para análises mais contextuais no CredAssist (com governança de dados).
- Alertas contínuos e agendamento de scans periódicos.
- Exportação PDF nativa e integração com SIEM.
- Autenticação multi-usuário e criptografia de dados em repouso.

---

## 16. Referências e documentos relacionados

### Documentação interna

| Arquivo | Conteúdo |
|---------|----------|
| [`README.md`](../README.md) | Visão rápida, stack, como rodar |
| [`APRESENTACAO.md`](APRESENTACAO.md) | Slides e roteiro oral |
| [`ROTEIRO-DEMO.md`](ROTEIRO-DEMO.md) | Script palavra por palavra da demo |
| [`COMO-DETECTA-VAZAMENTOS.md`](COMO-DETECTA-VAZAMENTOS.md) | Explicação técnica detalhada |
| [`arquitetura.drawio`](arquitetura.drawio) | Diagrama visual |

### Referências externas

- [CyBOK — Cyber Security Body of Knowledge](https://www.cybersecuritybodyofknowledge.org/)
- [Have I Been Pwned — Pwned Passwords API](https://haveibeenpwned.com/API/v3#PwnedPasswords)
- [LGPD — Lei 13.709/2018](http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- Verizon Data Breach Investigations Report (DBIR) — estatística de credenciais reutilizadas
- IBM Cost of a Data Breach Report — referência de custo de account takeover

---

*Documento gerado para o projeto CredLeak Radar — uso acadêmico. Todo o conteúdo é fictício e roda localmente para fins educacionais.*
