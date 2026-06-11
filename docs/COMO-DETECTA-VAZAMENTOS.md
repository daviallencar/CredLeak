# Como o CredLeak Radar detecta vazamentos

Este documento explica **como o sistema sabe** que uma credencial está exposta, **o que ele sabe sobre o local do vazamento** e **como associa tudo a uma conta**.

---

## Visão geral: duas verificações independentes

Durante o scan (`RadarContext.jsx` → `executarScan`), cada membro passa por **duas checagens**:

```
Membro cadastrado (email + senhaTeste + metadados)
        │
        ├──► 1) E-mail  →  breachesMock.js     (SIMULADO)
        │
        └──► 2) Senha   →  Pwned Passwords API (REAL)
        │
        ▼
   Motor de risco (risco.js) → score + severidade
```

Depois, o **app junta** os dois resultados ao membro que **você cadastrou**.

---

## Verificação 1 — Senha (REAL via Pwned Passwords)

### O que a API é

A **Pwned Passwords** (Troy Hunt / Have I Been Pwned) agrega **hashes SHA-1** de senhas que apareceram em vazamentos reais (LinkedIn, Adobe, coleções combinadas, etc.). São **bilhões** de entradas.

Ela **não armazena senhas em texto** — só hashes.

### Passo a passo no código (`pwnedPasswords.js`)

1. **Entrada:** campo `senhaTeste` do membro (ex.: `"password"`).

2. **Hash local:**
   ```text
   SHA-1("password") = 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8
   ```

3. **k-anonymity:** divide o hash em:
   - **Prefixo** (5 chars): `5BAA6` → enviado na URL  
     `GET https://api.pwnedpasswords.com/range/5BAA6`
   - **Sufixo** (35 chars): `1E4C9B93F3F0682250B6CF8331B7EE68FD8` → fica no navegador

4. **Resposta da API:** lista de linhas `SUFIXO:CONTAGEM`, ex.:
   ```text
   1E4C9B93F3F0682250B6CF8331B7EE68FD8:52256179
   ...
   ```

5. **Comparação local:** se o sufixo bate → `vazada: true`, `contagem: 52256179`.

### O que o sistema SABE sobre a senha

| Sabe | Não sabe |
|------|----------|
| Se **essa sequência de caracteres** já apareceu em vazamentos globais | **Em qual breach/site** vazou |
| **Quantas vezes** o hash aparece na base (contagem) | **Qual e-mail** estava junto naquele vazamento |
| Se a verificação foi online ou fallback offline | Se **esta pessoa específica** foi a vítima |

### Por que isso ainda é útil?

Se a senha `"123456"` aparece **milhões de vezes** na base, ela é **previsível e reutilizada**. Se o funcionário usa (ou algo parecido) na empresa, o risco de **credential stuffing** é alto — mesmo sem saber o site exato.

### Fallback offline

Se a API falhar, o código usa uma lista de senhas comuns (`123456`, `password`, etc.) e marca como vazada com contagem simbólica `999999`.

---

## Verificação 2 — E-mail (SIMULADO via `breachesMock.js`)

### O que faz

Consulta um objeto JavaScript que mapeia **e-mail → lista de breaches fictícios**:

```javascript
'diego.souza@empresa-exemplo.com': [
  { nome: 'GameServerLeak', ano: 2016, tiposDados: [...], senhaEmTextoClaro: true },
  { nome: 'ShopOnline', ano: 2018, ... },
  ...
]
```

### O que o sistema SABE sobre o e-mail (nesta demo)

| Sabe (mock) | Na vida real (HIBP pago) |
|-------------|---------------------------|
| Nome fictício do breach | Nome real (ex.: LinkedIn 2012) |
| Ano | Ano confirmado |
| Tipos de dado (e-mail, senha, cartão…) | Tipos reais expostos |
| Se senha estava em texto claro | Mesma informação |

### Por que é mock?

A API **"breached account"** do HIBP (por e-mail) exige:
- Chave de API **paga**
- Chamadas **server-side** (não pode expor chave no browser)

Para o projeto acadêmico, simulamos o comportamento esperado.

---

## Quem associa senha + e-mail + conta?

**O CredLeak Radar**, porque **você cadastrou** o membro:

```javascript
{
  nome: 'Ana Ribeiro',
  email: 'ana.ribeiro@empresa-exemplo.com',
  senhaTeste: 'password',  // ← você informou para o scan
  ...
}
```

O scan roda:

```javascript
const breaches = buscarBreaches(membro.email)      // mock → breaches da Ana
const senha = await verificarSenha(membro.senhaTeste)  // real → password vazada
```

O resultado fica **ligado à Ana**:

```javascript
{ membro: Ana, breaches: [...], senha: { vazada: true, contagem: 52256179 }, score: 100 }
```

**A API Pwned Passwords não sabe quem é Ana.** Ela só responde: "este hash de senha existe N vezes". A **correlação com a conta corporativa** é feita **dentro do app** porque o gestor cadastrou e-mail + senha de teste juntos.

---

## Diagrama mental

```text
                    Pwned Passwords API
                    ┌─────────────────────────┐
  senha "password"  │  Banco global de HASHes │
  ──hash SHA-1──►   │  (bilhões de senhas     │──► contagem: 52.256.179
  (só 5 chars       │   de vazamentos reais)   │    (NÃO diz onde nem quem)
   do hash)        └─────────────────────────┘
                              │
                              │  o APP junta com:
                              ▼
  email ana@...     ┌─────────────────────────┐
  ───────────────►  │  breachesMock (fictício)│──► CloudInvoice 2019...
                    └─────────────────────────┘
                              │
                              ▼
                    Resultado: Ana Ribeiro
                    - senha vazada globalmente
                    - e-mail em 2 breaches (mock)
                    - score Crítico
```

---

## Resumo para a apresentação (3 frases)

1. **Senha:** consultamos uma base **real** de hashes vazados; se o hash existe, a senha já circulou em **algum** vazamento — sabemos **quantas vezes**, não **onde**.

2. **E-mail:** na demo usamos breaches **fictícios por nome** (CloudInvoice, GameServerLeak); simula o que a HIBP faria com API paga.

3. **Conta:** o sistema sabe que **Ana + ana@empresa + password** formam um risco porque **você cadastrou essa combinação** na equipe; as APIs externas não cruzam e-mail com senha automaticamente neste projeto.

---

## Limitações honestas (cite na banca)

- Senha de teste ≠ senha real do AD (demo didática).
- E-mail mock ≠ consulta HIBP real.
- CredAssist roda 100% no navegador, sem API externa.
- Score é heurístico (pesos definidos em `risco.js`), não substitui auditoria profissional.
