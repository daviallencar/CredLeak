# Roteiro palavra por palavra — Demo CredLeak Radar (~10 min)

## Abertura (30 s)

> "Boa tarde. Vou apresentar o **CredLeak Radar**, uma plataforma de ciberproteção para PMEs que monitora se credenciais da equipe já vazaram. O projeto está fundamentado no **CyBOK**, nas áreas de Authentication e Security Operations."

---

## Problema (1 min)

> "Mais de 60% dos vazamentos envolvem credenciais. Funcionários reutilizam senhas entre sites pessoais e corporativos. Quando um site vaza, a conta da empresa fica exposta — especialmente se não houver MFA. Pequenas empresas não têm um SOC para monitorar isso."

---

## Solução (1 min)

> "O CredLeak cadastra a equipe, executa uma verificação em duas camadas — e-mail e senha — calcula um score de risco, gera um plano de ação e um relatório com LGPD. O CredAssist, um sistema especialista por regras, ajuda a priorizar em linguagem que o gestor entende."

---

## Arquitetura (1 min)

> *(Mostrar diagrama Draw.io)*  
> "Tudo roda no navegador. A senha é convertida em hash SHA-1 localmente; só cinco caracteres do hash vão para a API Pwned Passwords — isso se chama **k-anonymity**. A verificação de e-mail usa uma base fictícia porque a API real exige backend pago."

---

## Demo — Equipe (30 s)

> *(Abrir /equipe)*  
> "Temos cinco membros fictícios. Ana é CFO, admin, sem MFA. Carla é admin de TI, **com** MFA. Diego é suporte, sem MFA, senha fraca."

---

## Demo — Verificação (1 min)

> *(Clicar Iniciar Verificação)*  
> "O scan consulta a base de breaches por e-mail e a API Pwned Passwords para cada senha de teste. Reparem: a senha nunca trafega — só o prefixo do hash."

---

## Demo — Resultados (1,5 min)

> *(Abrir /resultado, clicar Diego Souza)*  
> "Diego aparece em **três vazamentos** fictícios de e-mail, dois com senha em texto claro. A senha `123456` retorna da API real como vazada milhões de vezes. Score **crítico**."

> *(Clicar Ana Ribeiro)*  
> "Ana: admin, sem MFA, senha `password` — mais de 52 milhões de ocorrências na API. Também crítico."

> *(Mencionar Carla)*  
> "Carla: MFA ativo, senha forte, zero breaches — risco baixo."

---

## Como sabe que vazou? (1 min) — IMPORTANTE

> "São **duas verificações diferentes**:

> **Senha:** a API Pwned Passwords mantém um banco com **bilhões de hashes** de senhas que apareceram em vazamentos reais ao longo dos anos. Se o hash da senha está lá, ela já vazou em **algum lugar do mundo** — mas a API **não diz onde** nem **com qual e-mail**. Só devolve a **contagem**.

> **E-mail:** no nosso projeto usamos dados **mockados** que simulam 'este e-mail apareceu no breach CloudInvoice em 2019'. Na vida real, serviços como Have I Been Pwned fazem isso — mas exigem API paga e servidor.

> **Quem associa membro + senha + breach?** O **nosso sistema**, porque **você cadastrou** aquele e-mail e aquela senha de teste na equipe."

---

## Demo — Plano e CredAssist (1 min)

> *(Abrir /plano)*  
> "Ações priorizadas: rotacionar senha imediata para Ana e Diego, ativar MFA."

> *(Abrir CredAssist, perguntar 'Quem é prioridade?')*  
> "O assistente lista os três piores riscos com justificativa."

---

## LGPD e conclusão (1 min)

> *(Abrir /relatorio, Exportar)*  
> "O relatório mapeia Art. 46 e 48 da LGPD — exposição de credencial pode caracterizar incidente de segurança."

> "Resumindo: projeto defensivo, verificação real de senha com privacy by design, automação por regras para triagem, alinhado ao CyBOK. Obrigado."

---

## Perguntas frequentes — respostas prontas

**"A senha vai para a internet?"**  
→ Não. Só 5 caracteres do hash SHA-1.

**"Sabe em qual site vazou?"**  
→ Senha: não. E-mail (mock): sim, nome fictício do breach.

**"É a senha real do funcionário?"**  
→ Na demo, é "senha de teste" fictícia. Em produção, o gestor informaria ou integraria com AD.

**"Por que mock no e-mail?"**  
→ API HIBP de conta exige chave paga + backend; documentamos como limitação didática.
