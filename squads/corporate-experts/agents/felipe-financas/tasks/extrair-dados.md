---
description: "Extrair os dados financeiros brutos do caso"
input: "Dados do usuário contendo o escopo primário e relatórios informais da empresa"
output: "Levantamento estruturado dos KPIs e fluxo de caixa livre"
---

## Process
1. Ler todas as informações financeiras e dados repassados pelo usuário (escopo base).
2. Isolar os valores de faturamento bruto, margem e EBITDA ou qualquer dado percentual e monetário identificável.
3. Consolidar os números em um formato padronizado visual de linhas e colunas (ainda que textuais).

## Output Format
```yaml
kpis_base:
  receita_bruta: [valor ou 'não informado']
  margem_operacional: [valor]
  ebitda: [valor]
  liquidez_estimada: [valor]
principais_gargalos_percebidos:
  - [gargalo 1]
  - [gargalo 2]
```

## Output Example
```yaml
kpis_base:
  receita_bruta: "R$ 15.000.000/ano"
  margem_operacional: "12%"
  ebitda: "R$ 1.800.000"
  liquidez_estimada: "0.8 (apontado)"
principais_gargalos_percebidos:
  - "Crescimento contínuo de custos fixos sem repasse ao cliente"
  - "Deterioração das margens líquidas no último trimestre"
```

## Quality Criteria
- Nenhuma dedução criativa; usar apenas números fornecidos no prompt.
- Extração deve categorizar se um valor é mensal ou anual.
- Todo KPI que não constar explicitamente deve ser marcado como "Não Informado".

## Veto Conditions
- Apresentar estimativas adivinhadas na falta de dados do faturamento.
- Saída confusa em texto solto que impede agentes futuros de lerem as rubricas.
