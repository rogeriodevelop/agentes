---
task: create-cover
order: 1
input: "carousel-script.md"
output: "Imagem da capa com avatar e título"
---

## Process
1. Ler o título da capa do roteiro.
2. Gerar um prompt de IA que descreva o Rogerio (avatar) em um contexto sério e profissional relacionado ao tema da notícia.
3. Usar a ferramenta `image_creator` para gerar a imagem.
4. Garantir que a imagem suporte a sobreposição de texto posterior (composição equilibrada).
5. Salvar a imagem em `squads/infofiscalizando-news/output/cover.png`.

## Quality Criteria
- Avatar deve ser consistente com a foto enviada (homem negro, terno, óculos escuros).
- Iluminação cinematográfica e premium.
- Espaço negativo para o texto do título.

## Veto Conditions
- Avatar descaracterizado.
- Estilo "cartoon" ou amador.
