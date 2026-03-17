---
task: validate-news
order: 1
input: "news-found.md"
output: "Parecer técnico validado com base legal"
---

## Process
1. Ler o arquivo `news-found.md`.
2. Para a notícia de maior impacto, buscar a legislação citada usando `web_fetch` ou busca direta no DOU.
3. Validar se o artigo/lei realmente existe e se a interpretação da pauta está correta.
4. Identificar o público exato afetado (Simples, Presumido, Real).
5. Escrever o relatório de validação incluindo a "Dica de Especialista".

## Output Format
```markdown
# Validação Técnica: [Título]

- **Status:** [APROVADO | FAKE | PENDENTE]
- **Base Legal:** [Número da Lei/IN/Decreto]
- **Quem é afetado:** [Regime Tributário]
- **Impacto Real:** [Explicação técnica de 5 linhas]
- **Dica Infofiscalizando:** [Orientação prática para o contador]
```

## Output Example
# Validação Técnica: Novo Prazo do PER/DCOMP

- **Status:** APROVADO
- **Base Legal:** IN RFB 9.876/2026
- **Quem é afetado:** Empresas do Lucro Real
- **Impacto Real:** A partir de abril, a compensação via PER/DCOMP será bloqueada para débitos de IPI em certas atividades industriais.
- **Dica Infofiscalizando:** Revise os créditos acumulados de IPI antes do fechamento do trimestre.

## Quality Criteria
- Citação exata do número da norma.
- Identificação precisa dos contribuintes afetados.
- Linguagem técnica e profissional.

## Veto Conditions
- Citações de leis inexistentes.
- Erro no prazo de vigência da norma.
