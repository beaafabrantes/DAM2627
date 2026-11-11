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

Em ecrãs pequenos, os cartões aparecem numa única coluna e o menu ajusta-se à largura disponível.

## Executar

É necessário ter Node.js e npm instalados. No VS Code, abre esta pasta e escolhe Terminal > Novo Terminal. Executa:

```bash
npm install
npm run dev
```

Abre no navegador o endereço indicado pelo Vite no terminal. Para preparar a versão de produção:

```bash
npm run build
npm run preview
```

## Organização

```text
src/
  main.jsx                       Inicia o React e importa o CSS
  App.jsx                        Guarda a lista e reúne os componentes
  data.js                        Array inicial de filmes
  index.css                      Estilos gerais, cartões e formulário
  components/
    cabeçalho.jsx                Logótipo e navegação
    cabeçalho.css                Estilos do cabeçalho
    CartaoFilme.jsx              Filme e botão de detalhes
    FormularioFilme.jsx          Campos e submissão do formulário
public/imagens/                  Ilustrações locais em SVG
```

## Onde estão os requisitos

| Requisito | Implementação |
| --- | --- |
| 3 componentes próprios | Cabecalho, CartaoFilme e FormularioFilme, além do App |
| Props | App envia `filme` ao cartão e `onAdicionar` ao formulário |
| Arrays e objetos | `FILMES_INICIAIS` em data.js |
| map() e key | `filmes.map()` e `key={filme.id}` no App |
| onClick e useState | Botão e estado `mostrarDetalhes` no cartão |
| Renderização condicional | `mostrarDetalhes && ...` e texto do botão com ternário |
| Campos controlados | `value`, `onChange` e `useState` no formulário |
| onSubmit | `guardarFilme` e `event.preventDefault()` |
| Atualização da lista | `setFilmes((anteriores) => [...anteriores, novoFilme])` |
| CSS e adaptação | Grelha de cartões e media queries |

## Limitações e imagens

Os três filmes iniciais são fictícios. As quatro ilustrações SVG foram criadas para este exemplo e estão incluídas na pasta public/imagens. Os novos filmes recebem uma ilustração genérica de cinema.

A lista é guardada apenas no estado React. Recarregar a página repõe os três filmes iniciais. Não existe gravação permanente, API, autenticação ou base de dados nesta versão.

## Demonstração

1. Mostrar os três filmes iniciais.
2. Clicar em Ver detalhes e depois em Ocultar detalhes.
3. Preencher título, género e descrição no formulário.
4. Clicar em Guardar filme e mostrar o novo cartão sem recarregar a página.
5. Abrir os detalhes do filme adicionado.
6. Reduzir a largura do navegador para mostrar a adaptação da interface.

## Antes da entrega

- Confirmar o número de estudante da Elisa Ramos neste README.
- Rever o tema e os conteúdos com o grupo.
- Entregar a ligação do repositório indicada no início deste README.
- Não incluir node_modules ou dist; o .gitignore já exclui essas pastas.
- Todos os elementos devem conseguir explicar o código. Consultar [a explicação do código](EXPLICACAO.md).
