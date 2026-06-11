# CredLeak Radar — Slides para Apresentação

> Projeto de ciberproteção · CyBOK · Disciplina Segurança da Informação

---

## Slide 1 — Título

**CredLeak Radar**  
Monitoramento de credenciais vazadas para equipes corporativas

- Aluno: [seu nome]
- Disciplina: Segurança da Informação / Proteção de Dados
- Arcabouço: **CyBOK**

---

## Slide 2 — Problema

**PMEs não monitoram se credenciais dos funcionários vazaram**

- 60%+ dos vazamentos envolvem credenciais reutilizadas (Verizon DBIR)
- Funcionário usa a mesma senha no trabalho e em sites pessoais
- Quando um site vaza, a senha pode abrir a conta corporativa
- PMEs não têm SOC para detectar isso

**Impacto:** account takeover, vazamento de dados, multa LGPD

---

## Slide 3 — Solução

**CredLeak Radar** — plataforma B2B que:

1. Cadastra a equipe
2. Verifica e-mails em vazamentos + senhas via API real (k-anonymity)
3. Calcula score de risco (0–100)
4. Prioriza ações (MFA, rotação de senha)
5. Gera relatório executivo com LGPD
6. CredAssist (sistema especialista por regras) explica riscos em linguagem de negócio

---

## Slide 4 — Benefício quantificável

| Métrica | Resultado |
|---------|-----------|
| Tempo de verificação | < 1 min para 5 membros |
| Credenciais expostas | 3 de 5 na demo |
| Risco crítico | 2 membros (ação imediata) |
| Privacidade | Senha nunca trafega (k-anonymity) |
| Custo evitado (ref.) | Account takeover ~ US$ 4,45M (IBM) |

---

## Slide 5 — Arcabouço CyBOK

**CyBOK — Cyber Security Body of Knowledge**

| Área | Aplicação no projeto |
|------|----------------------|
| **Authentication, Authorisation & Accountability** | MFA, least privilege, rotação de credenciais |
| **Security Operations & Incident Management** | Detecção de exposição, triagem, plano de resposta |

**Domínio:** proteção de identidade e credenciais corporativas

---

## Slide 6 — Arquitetura

*(Inserir diagrama exportado de `docs/arquitetura.drawio`)*

Camadas:
- **Navegador:** React, Web Crypto, localStorage
- **Serviços:** Pwned Passwords (real), breaches mock (e-mail), motor de risco
- **Assistente:** CredAssist (motor de regras / expert system)
- **Saída:** Plano de ação + Relatório LGPD

---

## Slide 7 — Como detecta senha vazada (k-anonymity)

1. SHA-1 da senha **no navegador** (Web Crypto)
2. Envia só **5 caracteres** do hash à API Pwned Passwords
3. API retorna sufixos + contagem de ocorrências
4. Compara localmente → ex.: `password` = 52 milhões de vazamentos

**A senha em texto nunca sai do dispositivo.**

---

## Slide 8 — O que sabe e o que NÃO sabe

| Verificação | Sabe o quê? | Limitação |
|-------------|--------------|-----------|
| **Senha (real)** | Se a senha já apareceu em vazamentos globais + quantas vezes | **Não** sabe em qual breach nem qual e-mail estava associado |
| **E-mail (mock)** | Nome do breach fictício, ano, tipos de dado | Dados simulados (API real exige backend pago) |

**Correlação no app:** você cadastra membro + senha de teste → o sistema associa os resultados àquela pessoa.

---

## Slide 9 — Tecnologias + automação inteligente

- **Pwned Passwords API** — verificação real, gratuita, privacy by design
- **Motor de score** — 6 fatores ponderados
- **CredAssist (expert system)** — prioriza, explica e resume por regras (sem API externa)
- **Evolução futura** — integração com LLMs para análises mais contextuais

> Automação acelera triagem; **não substitui** MFA nem rotação de senha.

---

## Slide 10 — Boas práticas CyBOK

- Privacy by design (k-anonymity)
- Least privilege (admin pesa mais no score)
- MFA como mitigação prioritária
- Rotação imediata de senhas comprometidas
- Conformidade LGPD (Art. 6, 46, 48, 49)

---

## Slide 11 — Demo ao vivo

1. Equipe → 5 membros fictícios
2. Verificação → scan com progresso
3. Resultados → Diego Souza (crítico)
4. Plano → ações priorizadas
5. CredAssist → "Quem é prioridade?"
6. Relatório → exportar

---

## Slide 12 — Conclusão

- Projeto de **ciberproteção defensiva**, não ofensiva
- Verificação **real** de senha com privacidade preservada
- Automação inteligente como camada de **decisão**, não substituto de controles
- Alinhado ao CyBOK e à LGPD

**Perguntas?**
