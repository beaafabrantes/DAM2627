# CineLista

Projeto da unidade curricular de Desenvolvimento de Aplicações Multimédia, 2026/2027.
Entrega intermédia: 12 de novembro de 2026.

**Repositório:** [beaafabrantes/DAM2627](https://github.com/beaafabrantes/DAM2627)

## Planeamento

**Objetivo:** criar um catálogo simples onde o utilizador consulta filmes, mostra ou esconde as respetivas descrições e adiciona novos filmes.

**Público-alvo:** pessoas que gostam de cinema e querem organizar uma pequena coleção.

### Elementos do grupo

| Nome | Número de estudante |
| --- | --- |
| Beatriz Abrantes | a64820 |
| Catarina Goncharova | 65002 |
| Elisa Ramos | A confirmar |

**Funcionalidades implementadas:** lista de filmes com imagem, título e género; botão para mostrar/ocultar detalhes; formulário com validação; atualização imediata da lista; adaptação a telemóveis.

**Possíveis funcionalidades para a entrega final:** pesquisar pelo título, remover filmes e marcar favoritos. São propostas, ainda não implementadas.

## Esboço da interface

```text
┌────────────────────────────────────────────────────────────┐
│ CineLista          Início   Os meus filmes  Adicionar filme │
├────────────────────────────────────────────────────────────┤
│ A tua próxima sessão começa aqui.                          │
│ Explora filmes e cria a tua coleção.                       │
│                                                            │
│ Os meus filmes                                             │
│ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐    │
│ │ Imagem         │ │ Imagem         │ │ Imagem         │    │
│ │ Género         │ │ Género         │ │ Género         │    │
│ │ Título         │ │ Título         │ │ Título         │    │
│ │ Ver detalhes   │ │ Ver detalhes   │ │ Ver detalhes   │    │
│ └────────────────┘ └────────────────┘ └────────────────┘    │
│ A descrição aparece no cartão quando se clica no botão.    │
│                                                            │
│ Adicionar novo filme                                       │
│ Título:     [________________________________]             │
│ Género:     [Aventura                       v]             │
│ Descrição:  [________________________________]             │
│             [Guardar filme]                                │
└────────────────────────────────────────────────────────────┘
```

