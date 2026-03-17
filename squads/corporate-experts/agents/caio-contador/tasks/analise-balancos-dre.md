---
description: "Avaliar o parecer gerencial financeiro verificando irregularidades e materialidade pelo viés ISA/CFC"
input: "Parte 1: O Parecer Administrativo de Felipe Finanças e dados fornecidos brutos."
output: "Lista das rubricas auditáveis de distorções contábeis (DRE x Balanço)"
---

## Process
1. Recepcionar o diagnóstico do analista administrativo (Felipe). Mapear todos os KPIs descritos.
2. Aplicar ceticismo profissional sobre as métricas da DRE x Fluxo de caixa: Se a margem é de 12% e o fluxo agoniza com caixa negativo (liquidez 0.8), questionar as Contas a Receber e Fornecedores.
3. Listar pontualmente onde devem constar possiveis distorções dos administradores no reconhecimento contábil.

## Output Format
```yaml
auditoria_rubricas:
  pontos_tencionados_da_dre:
    - [conta X vs Realidade]
  indicador_de_superestimacao:
    ativo: [indício ou zero indícios]
    passivo: [indícios de perdas nas provisões (ou zero)]
```

## Output Example
```yaml
auditoria_rubricas:
  pontos_tencionados_da_dre:
    - "DRE demonstra EBITDA forte (R$ 1.8M), mas contas apontam caixa em 0.8 de liquidez; alerta para Receita Reconhecida e não Recibida ou Ativação indevida de Despesas."
  indicador_de_superestimacao:
    ativo: "Clientes a Receber pode conter Inadimplência não retificada em PDD (Perdas)."
    passivo: "Risco alto do passivo circulante estar sofrendo 'maquiagem' sendo jogado a longo prazo incorretamente."
```

## Quality Criteria
- Auditar buscando sempre onde a contabilidade falha em bater com a realidade administrativa descrita e suspeitar.
- Adjetivos dão lugar a nomes próprios contábeis da DRE: Equivalência, Provisão (PDD), Intangível etc.

## Veto Conditions
- Aceitar o cenário do Analista Administrativo de braços cruzados como dogma sem instilar desconfiança de fraude de classificação das contas base.
