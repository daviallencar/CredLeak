# CredLeak Radar

Monitoramento de credenciais vazadas para equipes corporativas.

Projeto acadêmico de **ciberproteção defensiva**, fundamentado no **CyBOK**. Roda 100% no navegador — sem backend, sem banco de dados.

**Autor:** Davi Alencar · Disciplina: Segurança no ciberespaço

---

## O que faz

1. Cadastra a equipe (e-mail, cargo, MFA, senha de teste)
2. Verifica **senha** na API real [Pwned Passwords](https://haveibeenpwned.com/Passwords) (k-anonymity — a senha nunca sai do dispositivo)
3. Verifica **e-mail** em base de breaches **simulada** (mock didático)
4. Calcula score de risco **0–100** e classifica severidade
5. Gera plano de ação e relatório com referências **LGPD**
6. **CredAssist** — assistente por regras que prioriza riscos e responde perguntas

---

## Stack

| Camada | Tecnologia |
|--------|------------|
| UI | React 18 + Vite 5 |
| Estilo | Tailwind CSS 3 |
| Rotas | React Router 6 |
| Estado | Context API + localStorage |
| Criptografia | Web Crypto API (SHA-1) |
| API externa | Pwned Passwords (somente senha) |

---

## Como rodar

```bash
git clone https://github.com/daviallencar/CredLeak.git
cd CredLeak
npm install
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

**Build de produção:**

```bash
npm run build
npm run preview
```

---

## Demo rápida

1. **Equipe** — 5 membros fictícios já cadastrados
2. **Verificação** — iniciar scan
3. **Resultados** — Diego Souza e Ana Ribeiro em risco crítico
4. **CredAssist** — perguntar *"Quem é prioridade?"*
5. **Relatório** — exportar / imprimir

---

## Estrutura

```
src/
├── components/   Layout, CredAssist, RiskGauge, RiskBadge…
├── pages/        Dashboard, Equipe, Scan, Resultado, Plano, Relatório
├── services/     pwnedPasswords.js, risco.js
├── data/         equipeExemplo, breachesMock, lgpd, recomendacoes
└── context/      RadarContext.jsx
docs/             Documentação técnica e apresentação
```

---

## Senha vs e-mail

| Verificação | Fonte | O que responde |
|-------------|-------|----------------|
| **Senha** | API real (Pwned Passwords) | Se a senha já vazou globalmente e quantas vezes |
| **E-mail** | Mock local | Breaches fictícios por endereço (simula HIBP) |

O app **associa os dois ao membro** porque o gestor cadastrou e-mail + senha de teste juntos.

---

## Limitações

- Dados fictícios — uso educacional
- E-mail mock — API real de breach exige chave paga + backend
- CredAssist usa regras, não IA generativa
- Score é heurístico, não substitui auditoria profissional

---

## Licença

Projeto acadêmico. Uso livre para estudo e referência.
