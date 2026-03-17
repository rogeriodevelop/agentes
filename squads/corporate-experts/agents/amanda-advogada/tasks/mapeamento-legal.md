---
description: "Mapear o risco legal derivado das constatações administrativas e contábeis"
input: "Parecer de Felipe e Caio, com descrição geral da empresa."
output: "Matriz do Mapeamento Regulatória/Societário e Trabalhista inicial"
---

## Process
1. Ler todas as denúncias de inconsistências de Caixa e Contabilidade feitas.
2. Traduzi-las para a luz jurídica em três eixos: Solidariedade (Quem vai pagar a conta?), Compliance (Governo/Anticorrupção e LGPD vão multar?) e Covenants CVM (Acionistas ou Bancos).
3. Elaborar o quadro de ameaça com bases normativas reais (ex: mencionar artigos como 12.846/LGPD expressamente atrelados).

## Output Format
```yaml
mapeamento_de_due_diligence_legal:
  fatos_contabeis_geradores: [fatos gerados pelo time que disparam quebra de lei]
  lei_de_violacao_potencial: [Citar Lei E Artigo sem errar/alucinar]
  impacto_da_solidariedade: [Responsabilidade Civil atrelada a holding ou sócios]
```

## Output Example
```yaml
mapeamento_de_due_diligence_legal:
  fatos_contabeis_geradores: "Caixa drenado apontado por Caio Contábil indica possível insolvência trabalhista iminente não provisionada da terceirizada (Súmula 331 TST)."
  lei_de_violacao_potencial: "Art. 2ª, § 2º DA CLT (Grupo Econômico) e Risco passivo com fornecedores sob a égide Anti-corrupção em caso de M&A sucessória (Lei 12.846/13, Art 4)."
  impacto_da_solidariedade: "Risco de constrição judicial direto nas contas da Holding pelas pendências não quitadas listadas acima."
```

## Quality Criteria
- A listagem de leis não pode errar o nome da Lei base (LGPD 13.709 ou LEI 12.846). Nunca alucinar código.
- Deve alinhavar exatamente com um risco apontado pelos agentes prévios.

## Veto Conditions
- Reclamar de um risco totalmente esporádico (uma ação no Procon do Bairro) enquanto há uma fraude contábil de milhoes passando, foque na quebra severa e Compliance C-Level.
