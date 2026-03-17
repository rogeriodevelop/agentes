---
description: "Projetar cenários macro de viabilidade e consolidar as descobertas financeiras iniciais"
input: "Matriz dos 5 C's e as rubricas de base financeira (tarefas 1 e 2)"
output: "Parecer gerencial prospectivo de Finanças a ser entregue à Auditoria Contábil"
---

## Process
1. Juntar as análises de viabilidade e de dados brutos.
2. Criar duas premissas derivadas dos números para os próximos 12 meses: Cenário Base (tendência inalterada) e Cenário Crítico (materialização dos riscos).
3. Produzir o Relatório (Outputs Iniciais) completo em formato Markdown (com Bullet Points).

## Output Format
```markdown
# PARECER ADMINISTRATIVO DE FINANÇAS (Fase 1)

## 1. Dados Base Fixados
- Receita: [valor]
- EBITDA: [valor] (etc)

## 2. Diagnóstico da Viabilidade (5 C's)
- [Ponto forte ou fraco baseado nos indicadores]

## 3. Projeção Preditiva a 12 Meses
- **Cenário Tendência**: [descrição]
- **Riscos Primários Evidenciados**: [risco 1], [risco 2]
```

## Output Example
```markdown
# PARECER ADMINISTRATIVO DE FINANÇAS (Fase 1)

## 1. Dados Base Fixados
- **EBITDA**: R$ 1.800.000
- **Liquidez Corrente apontada**: 0.8

## 2. Diagnóstico da Viabilidade (5 C's)
Através da métrica dos 5 C's, o pilar da **Capacidade** mostra estrangulamento. A geração de fluxo livre de caixa é insuficiente contra obrigações ativas perante bancos (viabilidade sob Alto Risco).

## 3. Projeção Preditiva a 12 Meses
- **Cenário Tendência (Baseline)**: Manutenção do esgotamento da verba de giro e necessidade urgente de renegociação das dívidas vincendas (reperfilamento passivo).
- **Riscos Primários Evidenciados**: Falha crônica de liquidez e paralisação das compras por fornecedores que cortem linha de limite.
```

## Quality Criteria
- O parecer deve ser um texto frio aplicável diretamente ao redator e auditores finais.
- Evidenciar clareza total, usando seções h1, h2 e negritos ("bold") nos itens chave.
- Imutabilidade Factual. Os dados base fixados não podem divergir da Tarefa 1.

## Veto Conditions
- Prometer ou tentar dizer que "se a empresa investir em marketing ela vai se recuperar" (fuga do escopo e invenção barata).
- Deixar de estruturar o output usando as tags markdown `##`.
