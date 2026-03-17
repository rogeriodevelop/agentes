---
description: "Criar a matriz de inconsistências pautada em normas contábeis brasileiras ou do padrão IFRS"
input: "Lista de rubricas suspeitas contábeis da DRE"
output: "Mapeamento das 'Red Flags' justificadas pelas normas (PA 01 e afins)"
---

## Process
1. Transformar as rubricas suspeitas em achados claros (Red Flags) sob ótica da diligência.
2. Prever o risco em caso de "teste de recuperabilidade (Impairment)" obrigatório.
3. Referenciar o princípio do conservadorismo das normas onde for possível para indicar onde a firma maquiou.

## Output Format
```yaml
red_flags_auditoria:
  - falha_potencial: [Descrever a falha de reconhecimento]
    embasamento: [Que norma é afetada, ex: Omissão por princípio da competência]
    matriz_severidade: [Alta/Media/Baixa]
```

## Output Example
```yaml
red_flags_auditoria:
  - falha_potencial: "Lucro demonstrado na DRE sem geração correspondente nas atividades operacionais (Fluxo de contas a receber intocado)."
    embasamento: "Fere o conservadorismo e a provisão mínima para devedores, mascarando o real patrimônio antes do M&A."
    matriz_severidade: "Alta"
```

## Quality Criteria
- As Red Flags precisam descrever sempre como o número financeiro vai enganar a próxima pessoa lendo o balancete de forma artificial.
- Avaliação de severidade amarrada a quanto a variação monetária impacta a empresa (se fali ou se é erro menor de fechamento).

## Veto Conditions
- Apresentar um Red Flag vazio "Tem erro nos balanços". Descrever qual erro.
