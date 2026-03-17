---
task: find-news
order: 1
input: "Pautas de tendência ou foco de pesquisa"
output: "Lista de 3-5 notícias fiscais quentes com fontes"
---

## Process
1. Usar `web_search` para buscar notícias fiscais brasileiras das últimas 48h.
2. Priorizar portais: Receita Federal, Portal Contábeis, Valor Econômico (Seção Tributos).
3. Filtrar notícias que impactam o dia a dia do contador ou do empresário.
4. Para cada notícia: extrair título, data, link original e um resumo de 3 linhas.
5. Salvar o resultado em `squads/infofiscalizando-news/output/news-found.md`.

## Output Format
```yaml
news:
  - title: "Título da Notícia"
    source_url: "Link Original"
    date: "YYYY-MM-DD"
    impact_level: "Alto | Médio | Baixo"
    summary: "Resumo de 3 linhas focado no impacto contábil."
```

## Output Example
```yaml
news:
  - title: "Receita Federal altera regras do PER/DCOMP para 2026"
    source_url: "https://www.gov.br/receitafederal/..."
    date: "2026-03-15"
    impact_level: "Alto"
    summary: "A nova normativa altera o prazo de compensação de créditos tributários para empresas do Lucro Real, exigindo nova parametrização nos sistemas ERP."
```

## Quality Criteria
- Mínimo de 3 fontes diferentes.
- Dados atualizados (últimas 48 horas).
- Foco em empresas brasileiras.

## Veto Conditions
- Notícias com mais de 7 dias.
- Links quebrados ou inexistentes.
