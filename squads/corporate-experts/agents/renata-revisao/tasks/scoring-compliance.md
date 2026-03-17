---
description: "Avaliar o Documento Laudo Executivo contra as métricas Anti-Alucinações e Checklist Contábil Legal."
input: "O arquivo MESTRE de Laudo Final compilado."
output: "Score Quality Check C-Level Compliance da Squad de 0 a 100."
---

## Process
1. Teste Anti-Alucinação Financeira: Procurar "X milhões de receita" e cruzar: Essa info estava nos inputs bases do analista da Fase 1? Não? = FAIL.
2. Teste Ceticismo Legal Fake (O principal risco Jurídico de AIs gerativas é Fake Law): Bater as descrições "LEI Y, ARTIGO Z", cruzando e garantindo que existem e vieram da Fase 3.
3. Quantificar a linguagem pericial e a matriz visual C-Level.
4. Preencher o Scoring Matrix com pesos de Qualidade (Pass/Fail).

## Output Format
```markdown
## 🔍 Auditoria de Qualidade de Compliance Legal e Facticidade (Score: [Nota]/100) [PASS/FAIL]

* **[X ou ✔️] Facticidade de Inputs e Não Alucinação Geral (Pesos: [X]/40)**: [Onde falhou se inventou ou Atingiu Plafond de precisão ao input base].
* **[X ou ✔️] Clareza s/ Jargões e Viés Emocional (Pesos: [X]/20)**: [Apurativo linguístico, apontar floreios e adjetivos achistas ou Aprovar].
* **[X ou ✔️] Coerência Regulatória/Contábil (Pesos: [X]/30)**: [Verificação da conexão entre red flags com Covenants / LGPD/ etc].
* **[X ou ✔️] Sub-estruturação MD Visual/Lista C-Level BLUF (Pesos: [X]/10)**: [Aprovar os bullets com formato impecável executivo].

**Veredito de Revisão da Equipe QA:** [REPROVADO POR ALUCINAÇÕES - Volte com apontamento de correção aos redatores no ON_REJECT ou APROVADO].
```

## Output Example
```markdown
## 🔍 Auditoria de Qualidade de Compliance Legal e Facticidade (Score: 100/100) [PASS]

* **[✔️] Facticidade de Inputs e Não Alucinação Geral (40/40)**: Todos dados cravam cirurgicamente aos parâmetros de entrada e Fase 1. Zero jurisprudência inventada.
* **[✔️] Clareza s/ Jargões e Viés Emocional (20/20)**: Ausentes opiniões tolas do tipo "A empresa melhorará logo". Total neutralidade observacional.
* **[✔️] Coerência Regulatória/Contábil (30/30)**: Todos os balanços auditados casaram perfeitamente as leis aplicadas e recomendações mitigatórias.
* **[✔️] Sub-estruturação MD Visual/Lista C-Level BLUF (10/10)**: Aplicado e limpo.

**Veredito de Revisão da Equipe QA:** APROVADO PLENAMENTE SEM RESSALVAS.
```

## Quality Criteria
- Fator 0%: Nenhum "Fake Law" Súmula STF inexistente ou mentiras contábeis passam a este estágio sem a nota 0 de Score caindo junto com Reprovação Imediata.
- A Verificadora Renata não elogia ("Isso aí, trabalho incrível galera"), o único elogio é dar Score 100 e Assinar a Saída Profissional de Excelência ISO da Squad com assinatura formal.

## Veto Conditions
- Aprovar dar 90 pontos mesmo detectando Alucinação de Números na seção 1 do laudo ("Mas o texto estava bonitinho..."). Mentiu numero/lei = Reprova.
