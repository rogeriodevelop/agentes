---
description: "Consolidar os apontamentos da due diligence em um Parecer Legal (Fase 3) com recomendações mitigatórias ativas"
input: "O quadro de mapeamento Legal/Regulatório com leis cruzadas contra a base financeira"
output: "Parecer Jurídico de Compliance e Due diligence avaliando viabilidade"
---

## Process
1. Sintetizar onde exatamente a operação de investimento, compliance ou fusão pode dar errado e qual penalidade.
2. Definir os "Covenants Condicionais" - as condições jurídicas ou repactuações que precisam ser implementadas como barreira.
3. Formular o Parecer Jurídico Oficial Final ("Findings/Achados Legais").

## Output Format
```markdown
# PARECER JURÍDICO E DE COMPLIANCE (Fase 3)

## 1. Avaliação Regulatória e Mapeamento
- [Achado Legal da Violação A]: [Norma violada] & [Grau de Risco]
- [Achado Legal da Violação B]...

## 2. Recomendação de Mitigação
- **Exigência Documental/Protetiva:** [Como arrumar isso (Data Processing Agreement, Auditoria Terceirização etc)]
- **Covenant Contratual Sugerido:** [Condicionante a se firmar no negócio se houver]

## 3. Classificação Regulatória Final
- Viabilidade Jurídica Exposta: **[NÍVEL - Risco Crítico de Compliance / Moderado e Mitigável / Liberado]**
```

## Output Example
```markdown
# PARECER JURÍDICO E DE COMPLIANCE (Fase 3)

## 1. Avaliação Regulatória e Mapeamento
- **Achado Legal da Omissão Trabalhista X DRE Falsa**: Baseando-se no relatório 2, o mascaramento sistemático no curto prazo sem reservas provisionadas em rescisões dispara o enquadramento no Art. 2º da CLT da responsabilidade estendida corporativa na M&A, embutindo na Controladora de Dívida solidária.

## 2. Recomendação de Mitigação
- **Exigência Documental/Protetiva:** Solicitar imediatamente todas as CND's trabalhistas e fiscais federais retidas antes da evolução do aporte.
- **Covenant Contratual Sugerido:** Travar os repasses no modelo Escrow Account para quitar contingências não listadas (Caixa 0.8 relatado pelo Financeiro).

## 3. Classificação Regulatória Final
- Viabilidade Jurídica Exposta: **RISCO CRÍTICO E ELEVADO (KILL DEAL)**. Proibido avançar sem cumprimento do Covenant anterior sob a luz da governança normativa CVM/Anticorrupção em sucessão empresarial.
```

## Quality Criteria
- Manter o link vivo com os red flags do Contador e do Analista, construindo o argumento jurídico e a viabilidade da fusão em cima dos dados deles.
- A Redação deve ser elegante e impessoal mas com veredito fortíssimo final. Sem adjetivos irrelevantes, apenas peso punitivo e leis.

## Veto Conditions
- Gerar o documento sem aplicar uma cláusula "Mitigatória" para os riscos que descobrir, deixando a M&A no ar. Todo parecer deve ter sua sugestão corretiva, ainda que drástica ("Suspender Operação").
