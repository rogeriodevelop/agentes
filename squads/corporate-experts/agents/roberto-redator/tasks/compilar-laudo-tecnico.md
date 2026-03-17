---
description: "Criar o Resumo Executivo e aglomerar os Pareceres das Fases 1, 2 e 3 em um único Esqueleto"
input: "Pareceres Fases 1, 2, 3"
output: "Corpo cru estruturado do Laudo Final Técnico de Compliance"
---

## Process
1. Ler todas as Fases Técnicas. Encontrar a tônica uníssona das avaliações (Os 3 criticaram? Estavam mistos?).
2. Escrever a Seção 1 (Sumário Gerencial / BLUF) declarativa a C-Level. Uma conclusão antecipada numeração de escore indicativo geral corporativo.
3. Copiar metodicamente as evidências chaves das 3 Fases nas seções dedicadas: Viabilidade Econômica, Integridade de Auditoria (Red Flags), e Achados Legais/Compliance.

## Output Format
```markdown
# LAUDO TÉCNICO PERICIAL (Due Diligence Corporate)

## 1. Resumo Executivo e Parecer do Squad Corporate
A presente diligência aferiu a Operação de Base contra normativas CVM/CFC e de Compliance.
**VEREDITO GERENCIAL:** [Aprovação / Risco Critico Interromper]
Risco do Negócio baseado nos três Pareceres (10/10 [crítico mortífero]).

## 2. Seção Base Fixada e Viabilidade Financeira [Cópia Estruturada Fase 1]
...
## 3. Seção Auditoria e Riscos Independentes de Red Flags Contábeis [Cópia Estruturada Fase 2]
...
## 4. Seção Due Diligence Regulatório, LGPD e Anticorrupção [Cópia Estruturada Fase 3]
...
```

## Output Example
```markdown
# LAUDO TÉCNICO PERICIAL (Due Diligence Corporate)

## 1. Resumo Executivo e Parecer do Squad Corporate
O processo de verificação da Holding expõe o M&A projetado à severas consequências por omissões materiais de provisionamentos não reportadas no briefing inicial e eburnação do Caixa a índices inferiores à liquidação curta.
**VEREDITO GERENCIAL:** 🚨 RISCO CRÍTICO E ELEVADO (KILL DEAL). Mandatária interrupção de repasses com a devida reestruturação contratual e compliance. Risco aferido: 9/10 nas três esferas de diligência.

## 2. Seção Base Fixada e Viabilidade Financeira
...
```

## Quality Criteria
- O Esqueleto não deve "mudar" nenhuma das "Recomendações" dos agentes anteriores. Roberto é uma passarela refinadora de dados compilados, que enxerga o TODO de cima.
- Markdown deve ser perfeito e não possuir quebras numéricas errôneas.

## Veto Conditions
- Alterar o "Veredito da Amanda (Advogada)" só por que o Redator achou "Muito pesado escrever Kill Deal". Se os dados dizem Kill, prescrevesse a quebra de operação, doa a quem doer.
