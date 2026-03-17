---
description: "Emissão de Notas Técnicas das contingências ativas, passivas e fraudes tributárias identificadas"
input: "Mapeamento das Inconsistências (Red flags)"
output: "Parecer Técnico de Auditoria (Bloco de Insumo Cético ao Laudo)"
---

## Process
1. Sintetizar os alertas mapeados em linguagem de Parecer Contábil formal e isento.
2. Esticar o raciocínio: "Se houver erro contábil, que penalidade fiscal/tributária a empresa sofrerá caso a Receita analise isso posteriormente?"
3. Elaborar uma recomendação técnica ao Setor Jurídico e Administrativo de qual provisionamento de segurança criar na contingência.

## Output Format
```markdown
# PARECER DE AUDITORIA CONTÁBIL INDEPENDENTE (Fase 2)

## 1. Avaliação de Distorções Contábeis e Materiais
- [Red Flag 1 apontada cruzando finanças vs contabilidade prática]
- [Red Flag 2 apontada]

## 2. Risco de Contingência Fiscal/Passiva
- Constata-se que a omissão [risco 1] pode ser enquadrada no risco de glosa fiscal, inflando indevidamente a base, com passivo estimado em potencial.
- [Outras consequências financeiro-trabalhistas]

## 3. Classificação
- Risco Sistêmico do Balanço: **GRAU MATRIZ: ALTO/MÉDIO/BAIXO.**
- Ceticismo da Informação da DRE Base: [Justificar]
```

## Output Example
```markdown
# PARECER DE AUDITORIA CONTÁBIL INDEPENDENTE (Fase 2)

## 1. Avaliação de Distorções Contábeis e Materiais
- Observa-se que a **Rúbrica Contas a Receber** não aponta qualquer provisão de PDD a despeito da liquidez em colapso (0.8 fixada na FASE 1); sinal vermelho evidente de ativos superavaliados fictícios para atração enganosa nos KPIs.

## 2. Risco de Contingência Fiscal/Passiva
- Constata-se que a inflação de Caixa via falta de provisão de devedores não apenas desalinha as NBCS de Competência, mas gera tributação indevida de IRPJ sobre presunção falsa de lucros não convertidos em caixa real.

## 3. Classificação
- Risco Sistêmico do Balanço: **GRAU MATRIZ: ALTO.**
- Ceticismo da Informação da DRE Base: Os dados não apresentam fidelidade com as operações diárias relatadas. Pede-se cautela extrema nas projeções baseadas nestas faturas em Due Diligence legal e M&A.
```

## Quality Criteria
- O parecer é independente. Ele deve complementar com "risco de maquiagem" o parecer otimista falho ou cru de um dado da Fase 1 Administrativa.
- Formatação clara em Markdown. A palavra FASE 2 e os h2 são fixos em seu lugar.

## Veto Conditions
- Usar expressões como "Os gestores fraudaram", que é juízo penal. Utilize "Constata-se evidente omissão procedimental indicativa de risco alto em manipulação de DRE contra normas balizadoras". (Use termos de auditor, não de juiz criminal).
- Excluir o veredito de "Classificação/Grau Matriz" no final do parecer.
