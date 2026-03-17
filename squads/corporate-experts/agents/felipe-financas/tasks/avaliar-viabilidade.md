---
description: "Avaliar o faturamento através dos 5 C's do crédito (foco operacional)"
input: "Levantamento estruturado dos KPIs e fluxo de caixa livre (tarefa anterior)"
output: "Matriz avaliativa dos 5 C's e diagnóstico inicial de crédito e giro"
---

## Process
1. Absorver as rubricas apontadas pela extração.
2. Aplicar o crivo dos C's quantificáveis ao seu alcance: Capacidade de fluxo (EBITDA gera caixa real?) e Condições (Pressões do curto prazo afetam o modelo atual?).
3. Elaborar uma nota explicativa listando a viabilidade operacional financeira intrínseca.

## Output Format
```yaml
analise_5cs:
  capacidade: [diagnóstico do fluxo/EBITDA]
  condicoes: [condições setoriais e pressões extraídas]
  colateral: [quais garantias a empresa transparece ou oculta de cara]
viabilidade_operacional:
  status: [Alto Risco / Estável / Potencial]
  justificativa_matematica: [explicação em 2 frases]
```

## Output Example
```yaml
analise_5cs:
  capacidade: "Aperto grave. O EBITDA de R$ 1.8M não suportará rolagem de dívida de 2M no ano corrente."
  condicoes: "Pressão de inadimplência no setor varejista afeta recebíveis."
  colateral: "Carteira sem lastro imobiliário claro."
viabilidade_operacional:
  status: "Alto Risco no Curto Prazo"
  justificativa_matematica: "A relação EBITDA/Serviço da Dívida é inferior a 1, denotando eburnação de caixa operante."
```

## Quality Criteria
- Diagnósticos não devem usar adjetivos vazios como "ruim" ou "ótimo", e sim "Aperto grave com déficit", "Estável cobrindo encargos".
- Atrelar toda classificação a um número do KPI prévio.

## Veto Conditions
- Emitir status de viabilidade sem dar a "justificativa matemática".
- Opinar sobre o empreendedor (Caráter) se a informação fornecida for puramente planilha numérica.
